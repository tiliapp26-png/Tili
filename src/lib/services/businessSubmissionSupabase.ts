/**
 * Business Submission Service (Supabase)
 * Handles business registration form submissions to Supabase when configured
 */

import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { submitBusinessForm as submitFormGeneric, type BusinessSubmission } from "./formSubmission";

export async function submitBusinessFormSupabase(
  submission: BusinessSubmission,
  userId?: string
): Promise<{ success: boolean; message: string; id?: string }> {
  // If Supabase is configured, submit directly to database
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("business_submissions")
        .insert([
          {
            business_name: submission.businessName,
            owner_name: submission.contactName,
            phone: submission.phone,
            email: submission.email,
            city: submission.city,
            category: submission.businessType,
            kashrut: submission.kashrut ?? (submission.businessType === "restaurant" ? "kosher" : null),
            coupon_offer: submission.dealOffer,
            tier: submission.tier ?? "standard",
            status: "new",
            submitted_by: userId || null,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error("Supabase submission error:", error);
        // Fallback to generic form submission
        return submitFormGeneric(submission);
      }

      return {
        success: true,
        message:
          "הבקשה נשלחה בהצלחה! נשלח אליכם אישור תוך יום עסקים. תודה על הצטרפותכם ל-Tili!",
        id: data.id,
      };
    } catch (err: any) {
      console.error("Failed to submit business form to Supabase:", err);
      // Fallback to generic submission
      return submitFormGeneric(submission);
    }
  }

  // Fallback to generic form submission (Formspree, Webhook, etc.)
  return submitFormGeneric(submission);
}

/**
 * Record coupon redemption
 */
export async function recordCouponRedemption(
  userId: string,
  couponId: string,
  code: string
): Promise<{ success: boolean; message: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      success: true,
      message: "קוד הקופון נשמר בהצלחה",
    };
  }

  try {
    const { error } = await supabase
      .from("coupon_redemptions")
      .insert([
        {
          user_id: userId,
          coupon_id: couponId,
          code: code,
        },
      ]);

    if (error) {
      console.error("Failed to record coupon redemption:", error);
      return {
        success: false,
        message: "שגיאה בשמירת הקוד",
      };
    }

    return {
      success: true,
      message: "קוד הקופון נשמר בהצלחה",
    };
  } catch (err: any) {
    console.error("Error recording redemption:", err);
    return {
      success: false,
      message: "שגיאה בשמירת הקוד",
    };
  }
}
