/**
 * Form Submission Service
 * Handles business onboarding and other form submissions
 * All forms go through the submit-form Edge Function (stored + emailed by topic).
 */
import { submitForm } from "./api";

export interface BusinessSubmission {
  businessName: string;
  contactName: string;
  phone: string;
  email: string;
  businessType:
    | "restaurant"
    | "attractions"
    | "accommodation"
    | "farm"
    | "shop"
    | "other";
  /** Any locality name; older submissions used bet_shemesh / ashdod / rehovot. */
  city: string;
  dealOffer: string;
  kashrut?: string;
  tier?: string;
  timestamp?: string;
}

export interface SubmissionResult {
  success: boolean;
  message: string;
  id?: string;
  error?: string;
}

const CITY: Record<string, string> = { bet_shemesh: "בית שמש", ashdod: "אשדוד", rehovot: "רחובות" };
const TYPE: Record<BusinessSubmission["businessType"], string> = {
  restaurant: "מסעדה / קפה", attractions: "אטרקציה", accommodation: "אירוח", farm: "חווה", shop: "חנות", other: "אחר",
};

/** Business onboarding → stored + emailed to the owner as "[Tili · עסק חדש]". */
export async function submitBusinessForm(data: BusinessSubmission): Promise<SubmissionResult> {
  const res = await submitForm({
    topic: "business_signup",
    name: data.contactName,
    email: data.email,
    phone: data.phone,
    subject: `${data.businessName} · ${CITY[data.city] ?? data.city}`,
    message: data.dealOffer,
    fields: {
      "שם העסק": data.businessName,
      "קטגוריה": TYPE[data.businessType] ?? data.businessType,
      "עיר": CITY[data.city] ?? data.city,
      "כשרות": data.kashrut ?? "",
      "חבילה": data.tier ?? "",
      "הטבה למשתמשים": data.dealOffer,
    },
  });
  if (res.ok) {
    return { success: true, id: res.data.id, message: "הבקשה התקבלה! צוות Tili יבדוק את פרטי העסק ויחזור אליכם תוך יום עסקים." };
  }
  return { success: false, message: res.error, error: res.error };
}
