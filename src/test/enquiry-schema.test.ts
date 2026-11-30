import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry-schema";

const enquiry = {
  name: "Website test",
  email: "website-test@example.com",
  enquiry_type: "individual",
  message: "A private enquiry",
  submission_key: "11111111-1111-4111-8111-111111111111",
};
describe("Official enquiry fields", () => {
  it("accepts an individual enquiry without optional phone or deadline", () => {
    expect(enquirySchema.safeParse(enquiry).success).toBe(true);
  });
  it("requires a business name for business enquiries", () => {
    expect(
      enquirySchema.safeParse({ ...enquiry, enquiry_type: "business", business_role: "Owner" })
        .success,
    ).toBe(false);
  });
  it("requires a role for business enquiries", () => {
    expect(
      enquirySchema.safeParse({
        ...enquiry,
        enquiry_type: "business",
        business_name: "Test business",
      }).success,
    ).toBe(false);
  });
  it("accepts the complete business enquiry", () => {
    expect(
      enquirySchema.safeParse({
        ...enquiry,
        enquiry_type: "business",
        business_name: "Test business",
        business_role: "Owner",
      }).success,
    ).toBe(true);
  });
  it("rejects a submission without a name", () => {
    expect(enquirySchema.safeParse({ ...enquiry, name: "" }).success).toBe(false);
  });
  it("rejects a submission without a help request", () => {
    expect(enquirySchema.safeParse({ ...enquiry, message: "" }).success).toBe(false);
  });
});
