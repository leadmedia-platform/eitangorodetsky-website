import type { Metadata } from "next";
import Link from "next/link";
import SchemaOrg from "@/components/global/SchemaOrg";
import AiNativeDiagram from "@/components/AiNativeDiagram";
import { getProfilePageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Operator and architect running an AI-native marketing operation. 15+ years in digital — iGaming scale, €100M+ budgets, multicultural teams scaled to 120 — now building AI-augmented systems in public and helping senior marketing leaders do the same.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About — Eitan Gorodetsky", url: "/about", type: "profile" },
};

const timeline = [
  {
    year: "2010",
    title: "First steps in digital",
    description:
      "Started in Israeli digital marketing agencies. Learned how the internet actually works — not the theory, the practice.",
  },
  {
    year: "2014",
    title: "888 Holdings",
    description:
      "Joined one of the best companies in Israel to work for. Discovered iGaming and never looked back. SEO went from a skill to a craft — and a lens for seeing what dashboards miss.",
  },
  {
    year: "2016",
    title: "Malta chapter begins",
    description:
      "Moved to Malta for Catena Media. The iGaming capital of the world. Learned what real scale looks like — hundreds of sites, millions of visitors, multicultural teams across a dozen languages.",
  },
  {
    year: "2018",
    title: "Betsson Group",
    description:
      "Director of Acquisition across 20+ regulated markets. €100M+ budgets. A team I grew to 120 people across fifteen nationalities. The pattern became clear: the biggest opportunities are always hiding in plain sight.",
  },
  {
    year: "2022",
    title: "CPO at Speed Media Group",
    description:
      "Became Chief Product Officer. Ran multiple M&A deals from the inside — due diligence, integration, portfolio strategy. Saw companies through an acquisitor's eyes. The quiet dependencies and hidden costs show up fast when there's money on the table.",
  },
  {
    year: "2023",
    title: "TonyBet and new markets",
    description:
      "Director of Performance Marketing across six markets: Ireland, Canada, Netherlands, Spain, Latvia, Estonia. TV campaigns, sponsorships, the full spectrum. Proved the framework was portable.",
  },
  {
    year: "2025",
    title: "The intentional year",
    description:
      "Travelled. Went deep on AI — not reading about it, building with it. Built an AI agent product from scratch to understand the architecture from the inside. Surfed. Read. Thought. This is how I do transitions.",
  },
  {
    year: "2026",
    title: "Australia and what's next",
    description:
      "Central Coast. Ocean. Clarity. Building and running an AI-native operation — agency engagements, owned ventures, products — on my own, on an AI layer. Writing about what it actually takes, in the open.",
  },
];

const engagements = [
  {
    title: "AI/MarTech audit & transformation roadmap",
    description:
      "An honest read on where your AI implementation is stalling and what to build next. Documented audit of the stack, the gaps, and a sequenced roadmap. The entry point for deeper work.",
  },
  {
    title: "Fractional advisory",
    description:
      "Senior operator perspective — a few hours per month on AI-augmented marketing operations, growth architecture, or the back-office systems that make compound-context work possible. Two shapes: 2-hour strategy sprint or monthly retainer.",
  },
  {
    title: "Speaking, podcasts, and writing",
    description:
      "Board talks and team sessions on AI in marketing operations, governance that speeds you up rather than slowing you down, and operating models that actually ship. Open to conference appearances and podcasts for senior marketing leaders.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      <SchemaOrg data={getProfilePageSchema()} />

      {/* Hero */}
      <section
        className="py-24 md:py-32"
        style={{ background: "linear-gradient(135deg, #0d2b3e 0%, #1B5E8C 100%)" }}
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">
            About
          </p>
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            Operator. Architect.
          </h1>
          <p className="mt-4 max-w-[620px] text-lg text-white/80">
            I build AI-native marketing operations and help senior marketing leaders do the same.
            Fifteen years in digital — iGaming, tech, and regulated markets — now running a
            multi-pillar operation on the Central Coast of Australia, largely on my own, on an AI layer.
          </p>
        </div>
      </section>

      {/* Opening narrative — BLUF first */}
      <section className="bg-brand-bg py-24 md:py-32">
        <div className="mx-auto max-w-[680px] px-6">
          <div className="space-y-6 text-lg leading-[1.85] text-brand-dark">
            <p>
              Most people who call themselves AI transformation experts have never had to make one work
              on their own money. I have. I run a multi-pillar marketing operation — agency
              engagements, owned ventures, products — largely on my own, on an AI operating layer.
              That&apos;s the credential. Everything I write and every engagement I take comes from
              having built the thing, not from having advised on it.
            </p>
            <p>
              The fifteen years before that were proof-building in the hardest digital environments
              I could find. 888 Holdings in Tel Aviv, where SEO stopped being a job and became a
              craft for seeing what dashboards miss. Catena Media and then Betsson Group in Malta,
              where I ran digital acquisition across 20+ regulated markets with €100M+ in annual
              budgets and a team I grew to 120 people across fifteen nationalities. Speed
              Media Group, where M&A gave me an acquisitor&apos;s eye for how companies actually
              work versus how they think they work. TonyBet, where I launched six markets in two
              years and proved the framework was portable.
            </p>
            <p>
              The through-line in every role: the biggest opportunities are hiding in plain sight.
              The costs nobody&apos;s measuring. The process running on institutional memory
              that&apos;s one resignation away from collapsing. The gap between what the numbers say
              and what&apos;s actually happening. Finding that gap — and fixing it — is the craft.
            </p>
            <p>
              Then AI changed the economics of all of it. I went deep.
            </p>
            <p>
              2025 was intentional. I surfed. I read. I built an AI agent product from scratch to
              understand the architecture from the inside — not the chat interface, the memory layer,
              the integration model, the governance architecture that makes an autonomous system
              trustworthy rather than dangerous. Then I moved to the Central Coast of Australia and
              applied everything to an operation I own.
            </p>
            <p>
              What I now know: there&apos;s a gap between &quot;we use AI&quot; and &quot;we run on
              AI&quot; that most teams have no map for. I&apos;ve built that map by living inside
              it. Everything on this site — the essays, the frameworks, the original research —
              is the map, in public.
            </p>
          </div>
        </div>
      </section>

      {/* How the operation runs — AI-native architecture */}
      <section className="bg-brand-card py-20 md:py-28">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            How the operation runs
          </p>
          <h2 className="font-serif text-2xl font-bold text-brand-dark md:text-3xl">
            What &ldquo;AI-native&rdquo; actually means here
          </h2>
          <p className="mt-3 max-w-[640px] text-brand-gray">
            Not AI bolted on as a feature. Four layers that let the business run{" "}
            <em>on</em> it — and the reason one operator can run what used to take a team.
          </p>
          <div className="mt-12">
            <AiNativeDiagram />
          </div>
        </div>
      </section>

      {/* Original research — AI citation audit */}
      <section className="bg-brand-bg py-20 md:py-24">
        <div className="mx-auto max-w-[680px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Original research
          </p>
          <h2 className="font-serif text-2xl font-bold text-brand-dark md:text-3xl">
            What AI answer engines actually cite — and why it matters
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-[1.85] text-brand-dark">
            <p>
              In early 2026, I ran a 3,050-answer audit across ChatGPT, Perplexity, Google AI
              Overviews, and Claude — tracking which content they cite, how often, and what
              structural features predict a citation. Not what the SEO consensus says. What the
              data says.
            </p>
            <p>
              The findings changed how I think about every piece of content I publish. They&apos;re
              also the most concrete, honest account of AI citation mechanics I&apos;ve seen
              published — which is exactly why I made it public.
            </p>
          </div>
          <Link
            href="/writing/what-ai-actually-cites"
            className="mt-6 inline-block font-semibold text-brand-blue transition-colors hover:text-brand-teal"
          >
            Read: What AI Actually Cites →
          </Link>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-brand-card py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "€100M+", label: "Annual budgets managed" },
              { value: "120",    label: "Largest team led" },
              { value: "20+",    label: "Regulated markets" },
              { value: "15+",    label: "Years in digital" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl font-bold text-brand-blue">{stat.value}</p>
                <p className="mt-2 text-sm text-brand-gray">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-brand-bg py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            The Journey
          </p>
          <h2 className="mb-16 font-serif text-3xl font-bold text-brand-dark md:text-4xl">
            How I got here
          </h2>

          <div className="relative max-w-[680px]">
            <div className="absolute left-[44px] top-0 bottom-0 w-px bg-brand-gold/30 hidden md:block" />
            <div className="space-y-10">
              {timeline.map((item) => (
                <div key={item.year} className="md:flex md:gap-8">
                  <div className="mb-2 md:mb-0 md:w-[36px] md:flex-shrink-0">
                    <span className="font-mono text-sm font-bold text-brand-gold">
                      {item.year}
                    </span>
                  </div>
                  <div className="relative md:pl-10">
                    <div className="absolute left-[-5px] top-1 hidden h-2.5 w-2.5 rounded-full bg-brand-gold md:block" />
                    <h3 className="font-serif text-lg font-bold text-brand-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-brand-gray">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three ways to engage */}
      <section className="bg-brand-card py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            Work with me
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-brand-dark md:text-4xl">
            Three ways to work together
          </h2>
          <p className="mb-14 max-w-[620px] text-brand-gray">
            I take on a small amount of outside work alongside running my own operation.
            I don&apos;t sell packages off a shelf — but these are the shapes most engagements take.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {engagements.map((e, i) => (
              <div
                key={e.title}
                className="rounded-2xl border border-brand-dark/8 bg-brand-bg p-8"
              >
                <p className="mb-3 font-mono text-xs font-bold text-brand-gold">0{i + 1}</p>
                <h3 className="font-serif text-xl font-bold text-brand-dark">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">{e.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-brand-gray">
            Not currently doing: Director / VP / CMO / COO employment. Generic consulting outside
            this scope.{" "}
            <Link href="/work-with-me" className="font-medium text-brand-blue hover:text-brand-teal">
              Full details →
            </Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-bg py-20">
        <div className="mx-auto max-w-[600px] px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-brand-dark md:text-3xl">
            Want to have a real conversation?
          </h2>
          <p className="mt-4 text-base text-brand-gray">
            Tell me what you&apos;re working on. We&apos;ll figure out if — and how — I can help.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-block rounded-full bg-brand-blue px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
            >
              Reach out
            </Link>
            <Link
              href="/writing"
              className="inline-block rounded-full border border-brand-dark/20 px-8 py-3.5 text-sm font-semibold text-brand-dark transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              Read the essays
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
