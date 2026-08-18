import { PageShell } from "@/components/page-shell";
import { GrowthProviderStore } from "@/components/growth-provider-store";

export default function CheckoutPage() {
  return (
    <PageShell
      eyebrow="Secure Checkout"
      title="Growth Package & Services Checkout"
      intro="Select your package, provide your YouTube video/channel URL, and complete your order with 24/48-hour delivery timeline guarantee."
    >
      <GrowthProviderStore />
    </PageShell>
  );
}
