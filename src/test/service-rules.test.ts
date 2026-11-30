import { describe, expect, it } from "vitest";
import content from "@/components/bloomsbury/content.json";

describe("Official service fees and terms", () => {
  it("individual response opens from £5,400 including VAT", () => {
    expect(content.services.individuals.services[0]?.fee).toBe(
      "Opening phase from £5,400 including VAT",
    );
  });
  it("individual review is £3,000 including VAT", () => {
    expect(content.services.individuals.services[1]?.fee).toBe("£3,000 fixed fee including VAT");
  });
  it("individual retainer is £4,800 monthly with a £14,400 three-month initial commitment", () => {
    expect(content.services.individuals.services[2]?.fee).toBe(
      "From £4,800 a month including VAT. Three-month initial term, then monthly. Minimum initial commitment £14,400 including VAT.",
    );
  });
  it("business response opens from £7,500 plus VAT", () => {
    expect(content.services.businesses.services[0]?.fee).toBe(
      "Opening phase from £7,500 + VAT (£9,000 including UK VAT where applicable)",
    );
  });
  it("business review is £4,500 plus VAT for one defined review", () => {
    expect(content.services.businesses.services[1]?.fee).toBe(
      "£4,500 + VAT (£5,400 including UK VAT where applicable) for one defined review",
    );
  });
  it("business retainer is £6,000 plus VAT with an £18,000 three-month commitment", () => {
    expect(content.services.businesses.services[2]?.fee).toBe(
      "From £6,000 + VAT a month (£7,200 including UK VAT where applicable), quoted by scope. Three-month initial term, then monthly. Minimum initial commitment £18,000 + VAT (£21,600 including UK VAT where applicable).",
    );
  });
});
