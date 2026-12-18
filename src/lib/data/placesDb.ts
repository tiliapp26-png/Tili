/**
 * Places from the Supabase "places" table (supabase/migrations/003_places_admin.sql),
 * with the staff calls used by /admin.
 *
 * Without Supabase (local demo mode) everything runs against a copy kept in localStorage,
 * so the admin screen can be tried without touching the live database.
 * If the table is missing (migration not run yet), the site falls back to SAMPLE_PLACES.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import { SAMPLE_PLACES, type PlaceItem } from "./directoryPlaces";

export type PlaceCategory = PlaceItem["category"];

/** A place as the admin screen edits it. */
export interface PlaceRecord extends PlaceItem {
  published: boolean;
  sortOrder: number;
  updatedAt?: string;
}

interface PlaceRow {
  id: string;
  category: PlaceCategory;
  name: string;
  city: string;
  lat: number | null;
  lng: number | null;
  foods: string[];
  description: string;
  kashrut: string;
  shabbat: string;
  accessible: boolean;
  access_text: string;
  deal: string;
  caption: string;
  image_url: string;
  image_alt: string;
  price_level: number | null;
  prices: { label: string; price: string }[];
  rating: number;
  published: boolean;
  sort_order: number;
  updated_at?: string;
}

const IMAGE_SIZES = "(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px";
const BUCKET = "place-images";
const DEMO_KEY = "tili_demo_places";

/** The places table isn't in the generated Database type, so use an untyped client here. */
const db = supabase as unknown as SupabaseClient | null;

function rowToRecord(r: PlaceRow): PlaceRecord {
  const level = r.price_level;
  return {
    id: r.id,
    category: r.category,
    name: r.name,
    city: r.city,
    lat: r.lat ?? NaN,
    lng: r.lng ?? NaN,
    foods: r.foods ?? [],
    desc: r.description,
    kashrut: r.kashrut,
    shabbat: r.shabbat,
    accessible: r.accessible,
    accessText: r.access_text,
    deal: r.deal,
    caption: r.caption,
    image: { src: r.image_url, srcset: r.image_url, sizes: IMAGE_SIZES, alt: r.image_alt },
    initialRating: Number(r.rating) || 5,
    priceLevel: level === 1 || level === 2 || level === 3 ? level : null,
    prices: Array.isArray(r.prices) ? r.prices : [],
    published: r.published,
    sortOrder: r.sort_order,
    updatedAt: r.updated_at,
  };
}

function recordToRow(p: PlaceRecord): Omit<PlaceRow, "updated_at"> {
  return {
    id: p.id,
    category: p.category,
    name: p.name.trim(),
    city: p.city.trim(),
    lat: Number.isFinite(p.lat) ? p.lat : null,
    lng: Number.isFinite(p.lng) ? p.lng : null,
    foods: (p.foods ?? []).map((f) => f.trim()).filter(Boolean),
    description: p.desc.trim(),
    kashrut: p.kashrut.trim(),
    shabbat: p.shabbat.trim(),
    accessible: p.accessible,
    access_text: p.accessText.trim(),
    deal: p.deal.trim(),
    caption: p.caption.trim(),
    image_url: p.image.src,
    image_alt: p.image.alt.trim(),
    price_level: p.priceLevel ?? null,
    prices: (p.prices ?? [])
      .map((x) => ({ label: x.label.trim(), price: x.price.trim() }))
      .filter((x) => x.label || x.price),
    rating: p.initialRating,
    published: p.published,
    sort_order: p.sortOrder,
  };
}

export function sampleRecords(): PlaceRecord[] {
  return SAMPLE_PLACES.map((p, i) => ({ ...p, published: true, sortOrder: (i + 1) * 10 }));
}

/** A new, empty place for the "add business" form. */
export function blankPlace(): PlaceRecord {
  return {
    id: "",
    category: "restaurants",
    name: "",
    city: "",
    lat: NaN,
    lng: NaN,
    foods: [],
    desc: "",
    kashrut: "",
    shabbat: "",
    accessible: false,
    accessText: "",
    deal: "",
    caption: "",
    image: { src: "", srcset: "", sizes: IMAGE_SIZES, alt: "" },
    initialRating: 5,
    priceLevel: null,
    prices: [],
    published: true,
    sortOrder: 0,
  };
}

/* ---------------------------------------------------------------- demo store */

function demoLoad(): PlaceRecord[] {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    // JSON turns a missing location (NaN) into null; turn it back.
    if (raw) return (JSON.parse(raw) as PlaceRecord[]).map((p) => ({ ...p, lat: p.lat ?? NaN, lng: p.lng ?? NaN }));
  } catch {
    /* fall through to the samples */
  }
  return sampleRecords();
}

function demoSave(list: PlaceRecord[]) {
  localStorage.setItem(DEMO_KEY, JSON.stringify(list));
}

/* ---------------------------------------------------------------- public site */

/** The places the directory shows: published rows in staff order. */
export async function fetchPublishedPlaces(): Promise<PlaceItem[]> {
  if (!db) return demoLoad().filter((p) => p.published);
  const { data, error } = await db
    .from("places")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) return SAMPLE_PLACES; // table not created yet, or offline
  return (data as PlaceRow[]).map(rowToRecord);
}

/* ---------------------------------------------------------------- staff */

/** Whether the signed-in person may use /admin. The database enforces the same rule. */
export async function checkIsAdmin(): Promise<boolean> {
  if (!db) return true; // local demo mode
  const { data, error } = await db.rpc("is_admin");
  return !error && data === true;
}

export async function listAllPlaces(): Promise<PlaceRecord[]> {
  if (!db) return demoLoad();
  const { data, error } = await db
    .from("places")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw new Error(friendlyError(error.message));
  return (data as PlaceRow[]).map(rowToRecord);
}

export async function savePlace(place: PlaceRecord): Promise<PlaceRecord> {
  const isNew = !place.id;
  if (!db) {
    const list = demoLoad();
    const saved = { ...place, id: place.id || `p-${Date.now().toString(36)}`, updatedAt: new Date().toISOString() };
    demoSave(isNew ? [...list, saved] : list.map((p) => (p.id === saved.id ? saved : p)));
    return saved;
  }
  const row = recordToRow(place);
  const { id, ...rest } = row;
  const query = isNew
    ? db.from("places").insert(rest).select("*").single()
    : db.from("places").update(rest).eq("id", id).select("*").single();
  const { data, error } = await query;
  if (error) throw new Error(friendlyError(error.message));
  return rowToRecord(data as PlaceRow);
}

export async function deletePlace(id: string): Promise<void> {
  if (!db) {
    demoSave(demoLoad().filter((p) => p.id !== id));
    return;
  }
  const { error } = await db.from("places").delete().eq("id", id);
  if (error) throw new Error(friendlyError(error.message));
}

/** Shrinks a photo to at most 1600px wide as WebP, then uploads it. Returns its public address. */
export async function uploadPlaceImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("אפשר להעלות רק קובצי תמונה.");
  const blob = await shrinkImage(file, 1600);
  if (!db) return await blobToDataUrl(blob);
  const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.webp`;
  const { error } = await db.storage.from(BUCKET).upload(path, blob, {
    contentType: "image/webp",
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(friendlyError(error.message));
  return db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

async function shrinkImage(file: File, maxWidth: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.82));
  if (!blob) throw new Error("לא הצלחנו לעבד את התמונה. נסו תמונה אחרת.");
  return blob;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("לא הצלחנו לקרוא את התמונה."));
    reader.readAsDataURL(blob);
  });
}

function friendlyError(message: string): string {
  if (/row-level security|permission|not authorized|JWT/i.test(message)) return "אין לך הרשאה לשמור. ודאו שאתם מחוברים עם חשבון מנהל.";
  if (/relation .*places|schema cache|does not exist/i.test(message)) return "טבלת העסקים עוד לא הוקמה במסד הנתונים.";
  if (/Bucket not found/i.test(message)) return "תיקיית התמונות עוד לא הוקמה במסד הנתונים.";
  return `השמירה נכשלה: ${message}`;
}
