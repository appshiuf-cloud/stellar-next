export const metadata = {
  title: "Integrations - Stellar",
  description: "Connect Stellar to the tools your team already uses.",
};

import IntegrationsList from "./integrations-list";
import IntegrationsSection from "./integrations-section";

export default function Integrations() {
  return (
    <>
      <IntegrationsSection />
      <IntegrationsList />
    </>
  );
}
