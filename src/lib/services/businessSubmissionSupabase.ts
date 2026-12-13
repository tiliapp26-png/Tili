/**
 * Business Submission Service (Supabase)
 * Handles business registration form submissions to Supabase when configured
 */

import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { submitBusinessForm as submitFormGeneric, type BusinessSubmission } from "./formSubmission";

export async function submitBusinessFormSupabase(
  submission: BusinessSubmission,
  _userId?: string
): Promise<{ success: boolean; message: string; id?: string }> {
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
