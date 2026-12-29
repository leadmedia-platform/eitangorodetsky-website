import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import { getFullPersonSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Eitan Gorodetsky speaks on AI-native marketing operations, AI governance, and what AI actually cites — drawing on 15 years and €100M+ budgets across 20+ regulated markets.",
  alternates: { canonical: "/speaking" },
  openGraph: {
    title: "Speaking — Eitan Gorodetsky",
    url: "/speaking",
    type: "profile",
  },
};

const topics = [
  {
    title: "What an AI-native marketing operation actually looks like",
    description:
      "The maturity ladder from AI-as-tool to AI-as-architecture — and why most teams are stuck on the wrong rung. Practical, sequenced, and drawn from building one in the open.",
    href: "/writing/ai-native-marketing-operation",
  },
  {
    title: "Govern the blast radius, not the intelligence",
    description:
      "AI governance framed as a speed lever, not a compliance layer. The principle: constrain what can go wrong, not what the model can do — and watch the team move faster.",
    href: "/writing/ai-governance-blast-radius",
  },
  {
    title: "What AI actually cites",
    description:
      "A 3,050-answer audit across every major AI surface. What earns a citation, what gets ignored, and how to build content that AI systems reference rather than paraphrase.",
    href: "/writing/what-ai-actually-cites",
  },
  {
    title: "Architecture over headcount",
    description:
      "How AI-native operators run what used to take large teams — not by replacing people, but by building the right layer underneath them. The economics of the solo-operator model.",
    href: "/writing/architecture-over-headcount",
  },
];

const formats = [
  { label: "Keynote", description: "30–60 min" },
  { label: "Panel", description: "Moderator or panellist" },
  { label: "Podcast guest", description: "Long-form conversation" },
  { label: "Workshop / webinar", description: "Half-day or 90 min" },
];

export default function SpeakingPage() {
  return (
    <div className="pt-20">
      <PageSchema path="/speaking" type="ProfilePage" mainEntity={getFullPersonSchema()} metadata={metadata} />
      {/* Hero */}
      <section
        className="py-24 md:py-32"
        style={{ background: "linear-gradient(135deg, #04262e 0%, #0a4a55 100%)" }}
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
            Speaking
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            On the record about AI-native operations
          </h1>
          <p className="mt-6 max-w-[620px] text-lg text-white/80">
            I&apos;ve spent 15 years inside the engine rooms — managing €100M+ budgets, leading
            teams of up to 120 across 20+ regulated markets, and building what actually works
            when the stakes are real. I talk about AI-native operations from the inside: what the
            architecture looks like, where governance goes wrong, and what AI systems actually cite.
            Proof-over-claims. No slides built around buzzwords.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-gold hover:text-brand-dark"
          >
            Enquire about a booking
          </Link>
        </div>
      </section>

      {/* Signature Topics */}
      <section className="bg-brand-bg py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Signature topics
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-brand-dark md:text-4xl">
            Four talks. All built from original work.
          </h2>
          <p className="mb-14 max-w-[620px] text-brand-gray">
            Each topic is grounded in a published framework or research piece — not a
            recycled slide deck. Every talk can be adapted to keynote, panel, or workshop
            format.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {topics.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-brand-dark/8 bg-brand-card p-8"
              >
                <h3 className="font-serif text-xl font-bold text-brand-dark">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">{t.description}</p>
                <Link
                  href={t.href}
                  className="mt-5 inline-block text-sm font-semibold text-brand-blue transition-colors hover:text-brand-teal"
                >
                  Read the essay →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="bg-brand-card py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Formats
          </p>
          <h2 className="mb-14 font-serif text-3xl font-bold text-brand-dark md:text-4xl">
            How I show up
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {formats.map((f) => (
              <div
                key={f.label}
                className="rounded-2xl border border-brand-dark/8 bg-brand-bg p-8"
              >
                <h3 className="font-serif text-lg font-bold text-brand-dark">{f.label}</h3>
                <p className="mt-2 text-sm text-brand-gray">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility / Past stages */}
      <section className="bg-brand-bg py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Track record
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-brand-dark md:text-4xl">
            Proven on stage. Now pointed at AI and martech.
          </h2>
          <p className="mb-14 max-w-[640px] text-brand-gray">
            I started speaking on the world&apos;s biggest iGaming stages while running some of
            the most complex digital operations in the sector. That credibility is now applied
            to the question I think matters most: how senior operators and marketing leaders
            actually build on AI.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-dark/8 bg-brand-card p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                Stage history
              </p>
              <p className="font-serif text-lg font-bold text-brand-dark">
                SIGMA Gaming Summit &amp; MARE BALTICUM Gaming Summit
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                Industry panels on digital acquisition and operational intelligence. Speaking
                while directing acquisition across 20+ regulated markets with €100M+ annual
                budgets — not as an outside commentator, but as a practitioner doing the work.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-dark/8 bg-brand-card p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                Operator credentials
              </p>
              <div className="grid grid-cols-2 gap-6 mt-3">
                {[
                  { value: "€100M+", label: "Annual budgets managed" },
                  { value: "120",    label: "Largest team led" },
                  { value: "20+",    label: "Regulated markets" },
                  { value: "15+",    label: "Years in the field" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl font-bold text-brand-blue">{stat.value}</p>
                    <p className="mt-1 text-xs text-brand-gray">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience fit */}
      <section className="bg-brand-card py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Who it&apos;s for
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-brand-dark md:text-4xl">
            Best fit for senior audiences
          </h2>
          <p className="max-w-[620px] text-brand-gray">
            These talks land best with people who can tell when a speaker has actually done
            the work — not just read about it. Ideal audiences:
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Senior marketing leaders",
                detail: "VPs, CMOs, Heads of Growth — operators managing complexity at scale.",
              },
              {
                label: "Founders & operators",
                detail: "Building on AI and wrestling with the governance and architecture questions.",
              },
              {
                label: "AI and martech conferences",
                detail: "Events where the audience is expected to push back.",
              },
            ].map((a) => (
              <div
                key={a.label}
                className="rounded-2xl border border-brand-dark/8 bg-brand-bg p-6"
              >
                <h3 className="font-serif text-lg font-bold text-brand-dark">{a.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-gray">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-bg py-20">
        <div className="mx-auto max-w-[600px] px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-brand-dark md:text-3xl">
            Interested in having me speak?
          </h2>
          <p className="mt-4 text-brand-gray">
            Tell me about the event — format, audience, and what you&apos;re trying to get out of
            it. I&apos;ll let you know quickly if there&apos;s a fit.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-brand-blue px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
