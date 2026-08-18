import { PageShell } from "@/components/page-shell";
import { OwnerAdminPanel } from "@/components/owner-admin-panel";

export default function OwnerPage() {
  return (
    <PageShell
      eyebrow="Owner Control Center"
      title="Victor Official Administrative Console"
      intro="Manage user campaigns for Watch Hours, Likes, Comments, and Subscribers. Review UTR payments, set delivery progress %, and record execution logs."
    >
      <OwnerAdminPanel />
    </PageShell>
  );
}
