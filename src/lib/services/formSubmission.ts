/**
 * Form Submission Service
 * Handles business onboarding and other form submissions
 * Supports multiple backends: Formspree, Supabase, EmailJS, Webhooks
 */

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
  city: "bet_shemesh" | "ashdod" | "rehovot";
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

/**
 * Get submission endpoint from environment or config
 * Falls back gracefully if not configured
 */
function getSubmissionConfig() {
  return {
    // Formspree endpoint: https://formspree.io/f/YOUR_FORM_ID
    formspreeId: import.meta.env.VITE_FORMSPREE_ID || "",
    // Supabase: direct insert via REST API
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
    supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    // Generic webhook endpoint
    webhookUrl: import.meta.env.VITE_WEBHOOK_URL || "",
    // EmailJS service
    emailjsServiceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
    emailjsTemplateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
    emailjsUserId: import.meta.env.VITE_EMAILJS_USER_ID || "",
  };
}

/**
 * Submit business onboarding form
 * Tries configured backend in priority order
 */
export async function submitBusinessForm(
  data: BusinessSubmission
): Promise<SubmissionResult> {
  const config = getSubmissionConfig();
  const payload = {
    ...data,
    timestamp: data.timestamp || new Date().toISOString(),
  };

  try {
    // Try Formspree first
    if (config.formspreeId) {
      return await submitToFormspree(config.formspreeId, payload);
    }

    // Try Supabase second
    if (config.supabaseUrl && config.supabaseKey) {
      return await submitToSupabase(config.supabaseUrl, config.supabaseKey, payload);
    }

    // Try generic webhook
    if (config.webhookUrl) {
      return await submitToWebhook(config.webhookUrl, payload);
    }

    // Try EmailJS
    if (config.emailjsServiceId && config.emailjsTemplateId) {
      return await submitToEmailJS(config, payload);
    }

    // No backend configured: return success with mock ID
    console.warn(
      "No submission backend configured. Form data logged to console."
    );
    console.log("Business submission:", payload);

    return {
      success: true,
      message:
        "פנייתכם התקבלה (מצב פיתוח). צוות Tili ייצור עמכם קשר בהקדם.",
      id: `mock_${Date.now()}`,
    };
  } catch (error: any) {
    return {
      success: false,
      message: "חלה שגיאה בשליחת הטופס. אנא נסו שנית בעוד מספר רגעים.",
      error: error?.message,
    };
  }
}

async function submitToFormspree(
  formspreeId: string,
  data: BusinessSubmission
): Promise<SubmissionResult> {
  const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Formspree submission failed");
  }

  return {
    success: true,
    message: "תודה רבה! פנייתכם התקבלה בהצלחה. צוות Tili ייצור עמכם קשר בהקדם.",
    id: `formspree_${Date.now()}`,
  };
}

async function submitToSupabase(
  supabaseUrl: string,
  supabaseKey: string,
  data: BusinessSubmission
): Promise<SubmissionResult> {
  const response = await fetch(`${supabaseUrl}/rest/v1/business_submissions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Supabase insertion failed");
  }

  const result = await response.json();
  return {
    success: true,
    message: "תודה רבה! פנייתכם התקבלה בהצלחה. צוות Tili ייצור עמכם קשר בהקדם.",
    id: result[0]?.id || `supabase_${Date.now()}`,
  };
}

async function submitToWebhook(
  webhookUrl: string,
  data: BusinessSubmission
): Promise<SubmissionResult> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Webhook submission failed");
  }

  return {
    success: true,
    message: "תודה רבה! פנייתכם התקבלה בהצלחה. צוות Tili ייצור עמכם קשר בהקדם.",
    id: `webhook_${Date.now()}`,
  };
}

async function submitToEmailJS(
  config: ReturnType<typeof getSubmissionConfig>,
  data: BusinessSubmission
): Promise<SubmissionResult> {
  // EmailJS requires their SDK, so we'll make a direct API call instead
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: config.emailjsServiceId,
      template_id: config.emailjsTemplateId,
      user_id: config.emailjsUserId,
      template_params: data,
    }),
  });

  if (!response.ok) {
    throw new Error("EmailJS submission failed");
  }

  return {
    success: true,
    message: "תודה רבה! פנייתכם התקבלה בהצלחה. צוות Tili ייצור עמכם קשר בהקדם.",
    id: `emailjs_${Date.now()}`,
  };
}
