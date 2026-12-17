import type { Metadata } from "next";

import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service - Stellar",
  description: "The terms and conditions that govern your use of Stellar.",
};

export default function Terms() {
  return <LegalPage slug="terms" />;
}
