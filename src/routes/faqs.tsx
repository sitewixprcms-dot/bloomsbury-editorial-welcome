import { createFileRoute } from "@tanstack/react-router";
import { FAQsPage } from "@/components/bloomsbury/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/faqs")({
  head: () =>
    pageHead(
      "FAQs",
      "Frequently asked questions about getting started, advice and responsibilities, fees and scope, and sensitive information.",
    ),
  component: FAQsPage,
});
