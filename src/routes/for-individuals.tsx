import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/bloomsbury/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/for-individuals")({
  head: () =>
    pageHead(
      "For Individuals",
      "Private advice when your next decision matters. Serious Matters, Private Affairs Review and Retained Private Advisory.",
    ),
  component: () => <ServicePage audienceType="individuals" />,
});
