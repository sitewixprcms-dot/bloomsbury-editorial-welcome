import { createFileRoute } from "@tanstack/react-router";
import { EnquiryPage } from "@/components/bloomsbury/enquiry-page";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/make-an-enquiry")({
  head: () =>
    pageHead(
      "Make an Enquiry",
      "Begin a private conversation. Tell us briefly what you need help with and whether there is a deadline. Sensitive details can wait until we speak.",
    ),
  component: EnquiryPage,
});
