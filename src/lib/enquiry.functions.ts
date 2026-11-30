import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: existing, error: existingError } = await supabaseAdmin
      .from("enquiry_submissions")
      .select("id")
      .eq("submission_key", data.submission_key)
      .maybeSingle();
    if (existingError)
      throw new Error("Your enquiry could not be sent. Please try again or email us.");
    if (existing) return { success: true };
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabaseAdmin
      .from("enquiry_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", since);
    if (countError)
      throw new Error("Your enquiry could not be sent. Please try again or email us.");
    if ((count ?? 0) >= 3)
      throw new Error("Please wait before sending another enquiry, or email us directly.");
    const { website: _website, ...record } = data;
    const { error } = await supabaseAdmin.from("enquiry_submissions").insert(record);
    if (error && error.code !== "23505")
      throw new Error("Your enquiry could not be sent. Please try again or email us.");
    return { success: true };
  });
