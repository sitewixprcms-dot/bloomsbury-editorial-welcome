import { createFileRoute } from "@tanstack/react-router";
import { Homepage } from "@/components/bloomsbury/homepage";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bloomsbury Consultancy — Independent Strategic Advisory" },
      {
        name: "description",
        content:
          "Private counsel for the decisions that matter. Independent strategic advice for individuals and businesses facing serious allegations, investigations and disputes.",
      },
      { property: "og:title", content: "Bloomsbury Consultancy — Private Counsel" },
      {
        property: "og:description",
        content:
          "Independent strategic advice for individuals and businesses facing serious allegations, investigations and disputes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Homepage,
});
