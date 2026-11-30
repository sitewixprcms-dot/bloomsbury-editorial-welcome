import { z } from "zod";

export const enquirySchema = z
  .object({
    name: z.string().trim().min(1, "Please enter your name.").max(200),
    email: z.email("Please enter a valid email address.").trim().toLowerCase().max(320),
    phone: z.string().trim().max(60).default(""),
    enquiry_type: z.enum(["individual", "business"]),
    business_name: z.string().trim().max(200).default(""),
    business_role: z.string().trim().max(200).default(""),
    message: z.string().trim().min(1, "Please tell us what you would like help with.").max(10000),
    deadline: z.string().trim().max(300).default(""),
    submission_key: z.uuid(),
    website: z.string().max(0).default(""),
  })
  .superRefine((data, ctx) => {
    if (data.enquiry_type === "business") {
      if (!data.business_name)
        ctx.addIssue({
          code: "custom",
          path: ["business_name"],
          message: "Please enter the business name.",
        });
      if (!data.business_role)
        ctx.addIssue({
          code: "custom",
          path: ["business_role"],
          message: "Please enter your role.",
        });
    }
  });
