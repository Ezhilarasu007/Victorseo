import { PageShell } from "@/components/page-shell";

const faqs = [
  "What does VictorSEO analyze?",
  "Does VictorSEO guarantee YouTube views or subscribers?",
  "Can I connect my YouTube channel?",
  "How does pricing work?",
  "How do I request deletion of my data?",
];

export default function HelpPage() {
  return (
    <PageShell
      eyebrow="Help"
      title="Help center"
      intro="Search help, browse FAQs, contact support, and manage your tickets."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel p-6">
          <div className="input-shell px-4 py-3">
            <input placeholder="Search help" className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none" />
          </div>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <div key={faq} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-slate-200">
                {faq}
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel p-6">
          <h2 className="text-xl font-semibold text-white">Contact support</h2>
          <a href="mailto:arasu9629@gmail.com" className="mt-4 inline-block text-cyan-300">arasu9629@gmail.com</a>
          <div className="mt-6 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 p-4 text-sm text-cyan-100">
            Ticket history and status updates are available in the owner and user support workflows.
          </div>
        </div>
      </div>
    </PageShell>
  );
}
