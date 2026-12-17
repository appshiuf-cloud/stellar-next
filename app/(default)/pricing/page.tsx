export const metadata = {
  title: "Pricing - Stellar",
  description: "Simple, transparent pricing that scales with your team.",
};

import Cta from "@/components/cta";
import Customers from "@/components/customers";
import Faqs from "@/components/faqs";
import Features from "@/components/features-05";

import PricingSection from "./pricing-section";

export default function Pricing() {
  return (
    <>
      <PricingSection />
      <Features />
      <Customers />
      <Faqs />
      <Cta />
    </>
  );
}
