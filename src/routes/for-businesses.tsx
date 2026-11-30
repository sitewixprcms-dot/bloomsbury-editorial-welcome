import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/bloomsbury/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/for-businesses")({
  head: () =>
    pageHead(
      "For Businesses",
      "Independent advice for owners and leadership teams. Business Response, Compliance & Controls Review and Retained Business Advisory.",
    ),
  component: () => <ServicePage audienceType="businesses" />,
});
