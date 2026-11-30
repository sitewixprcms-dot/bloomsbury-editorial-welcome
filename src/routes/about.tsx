import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/bloomsbury/pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About",
      "Clear judgement when several interests are at stake. Meet Rawaid Khan and the Bloomsbury Consultancy team.",
    ),
  component: AboutPage,
});
