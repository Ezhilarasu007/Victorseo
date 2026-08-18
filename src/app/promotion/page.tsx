import { PageShell } from "@/components/page-shell";
import { GrowthProviderStore } from "@/components/growth-provider-store";

export default function PromotionPage() {
  return (
    <PageShell
      eyebrow="VictorSEO Provider Hub"
      title="Watch Hours, Likes, Comments & Subscribers Platform"
      intro="Order real audience watch hours, likes, custom comments, and authentic subscribers. All orders feature 24 to 48-hour delivery timeline guarantee, UTR payment verification, and live progress tracking."
    >
      <GrowthProviderStore />
    </PageShell>
  );
}
