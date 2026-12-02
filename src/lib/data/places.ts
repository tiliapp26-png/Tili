/**
 * Places Directory Data Layer
 * Typed data for restaurants, attractions, accommodations, etc.
 * Ready for Supabase/REST integration via adapter pattern
 */

export interface Place {
  id: string;
  name: string;
  description: string;
  category: "restaurant" | "attractions" | "accommodation" | "farm" | "shop";
  city: "bet_shemesh" | "ashdod" | "rehovot";
  address: string;
  phone: string;
  website?: string;
  hours?: string;
  image?: string;
  tags: ("kosher" | "mehadrin" | "family-friendly" | "couples" | "wheelchair-accessible" | "wifi" | "takeout")[];
  kosherDetails?: {
    level: "kosher" | "mehadrin" | "mehadrin-strict";
    certifier?: string;
    notes?: string;
  };
  rating?: number;
  reviewCount?: number;
  mapsUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: string;
  placeId: string;
  title: string;
  description: string;
  discount: string; // e.g. "15% off", "2 for 1"
  code?: string;
  expiresAt: string;
  category: "restaurant" | "attractions" | "shop";
  image?: string;
  createdAt: string;
  updatedAt: string;
}

// Mock data for initial display
export const MOCK_PLACES: Place[] = [
  {
    id: "place_1",
    name: "ביסטרו שורק",
    description: "מסעדה כשרה מהודרת עם מטבח מודרני וקיץ אוורי",
    category: "restaurant",
    city: "bet_shemesh",
    address: "רחוב נחל שורק 12, בית שמש",
    phone: "02-999-8877",
    website: "https://example.com",
    hours: "שני-שבת: 11:00-23:00",
    tags: ["kosher", "mehadrin", "family-friendly", "wifi"],
    kosherDetails: {
      level: "mehadrin",
      certifier: "הרבנות המקומית",
      notes: "בדיקה קשוחה וחמץ",
    },
    rating: 4.8,
    reviewCount: 127,
    mapsUrl: "https://maps.google.com/",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "place_2",
    name: "פארק טבע אדומים",
    description: "אתר טבע משפחתי עם שבילי הליכה וקניון",
    category: "attractions",
    city: "ashdod",
    address: "מחוז אדומים, אשדוד",
    phone: "08-654-3210",
    tags: ["family-friendly", "wheelchair-accessible"],
    rating: 4.5,
    reviewCount: 89,
    mapsUrl: "https://maps.google.com/",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const MOCK_COUPONS: Coupon[] = [
  {
    id: "coupon_1",
    placeId: "place_1",
    title: "15% הנחה על כל התפריט",
    description: "הנחה של 15% בביקור כלשהו, לא צורף עם הצעות אחרות",
    discount: "15% off",
    code: "TILI15",
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    category: "restaurant",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Cache for client-side filtering
let placesCache: Place[] = [...MOCK_PLACES];
let couponsCache: Coupon[] = [...MOCK_COUPONS];

/**
 * Adapter pattern: Ready for Supabase integration
 * Just replace the implementation to call your backend
 */
export const PlacesService = {
  async getAll(): Promise<Place[]> {
    // TODO: Replace with Supabase query
    // const { data } = await supabase.from('places').select('*');
    return placesCache;
  },

  async getById(id: string): Promise<Place | null> {
    return placesCache.find((p) => p.id === id) || null;
  },

  async search(
    query: string,
    filters?: {
      category?: Place["category"];
      city?: Place["city"];
      tags?: string[];
    }
  ): Promise<Place[]> {
    let results = placesCache;

    // Text search on name and description
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Filter by category
    if (filters?.category) {
      results = results.filter((p) => p.category === filters.category);
    }

    // Filter by city
    if (filters?.city) {
      results = results.filter((p) => p.city === filters.city);
    }

    // Filter by tags (any match)
    if (filters?.tags && filters.tags.length > 0) {
      results = results.filter((p) =>
        filters.tags!.some((tag) => p.tags.includes(tag as any))
      );
    }

    return results;
  },

  async add(place: Omit<Place, "id" | "createdAt" | "updatedAt">): Promise<Place> {
    const newPlace: Place = {
      ...place,
      id: `place_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    placesCache.push(newPlace);
    return newPlace;
  },
};

export const CouponsService = {
  async getAll(): Promise<Coupon[]> {
    // TODO: Replace with Supabase query
    return couponsCache;
  },

  async getByPlaceId(placeId: string): Promise<Coupon[]> {
    return couponsCache.filter((c) => c.placeId === placeId);
  },

  async search(query: string, filters?: { category?: Coupon["category"] }): Promise<Coupon[]> {
    let results = couponsCache;

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }

    if (filters?.category) {
      results = results.filter((c) => c.category === filters.category);
    }

    return results;
  },

  async add(coupon: Omit<Coupon, "id" | "createdAt" | "updatedAt">): Promise<Coupon> {
    const newCoupon: Coupon = {
      ...coupon,
      id: `coupon_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    couponsCache.push(newCoupon);
    return newCoupon;
  },
};
