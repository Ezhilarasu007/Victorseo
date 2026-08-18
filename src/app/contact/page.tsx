import { PageShell } from "@/components/page-shell";

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Contact VictorSEO"
      intro="Reach out for support, business queries, media requests, or product questions."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Email</h2>
          <a href="mailto:arasu9629@gmail.com" className="mt-4 block text-cyan-300">arasu9629@gmail.com</a>
        </div>
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Support hours</h2>
          <p className="mt-4 text-slate-300">Response windows vary by request type and workload, but most support and sales inquiries are handled as promptly as possible.</p>
        </div>
      </div>
    </PageShell>
  );
}
