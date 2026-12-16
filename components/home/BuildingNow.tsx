import Link from "next/link";

const items = [
  {
    kind: "Essay",
    title: "My websites send me 167 notes every morning",
    body: "132 websites, one program that reads their numbers every night. The seven stages, with the real counts.",
    href: "/writing/website-sensing-loop",
    cta: "Read the essay",
  },
  {
    kind: "Code",
    title: "site-sense",
    body: "The first stage of that loop as code you can run. Point it at your own site and get a morning list.",
    href: "https://github.com/eitangorodetsky/site-sense",
    cta: "Open on GitHub",
  },
  {
    kind: "Essay",
    title: "912 lessons from agent skills that fix themselves",
    body: "About 90 skills, seven months, every mistake turned into an edit. What held up and what quietly stopped.",
    href: "/writing/self-improving-agent-skills",
    cta: "Read the essay",
  },
];

export default function BuildingNow() {
  return (
    <section id="building-now" className="scroll-mt-20 bg-brand-bg py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
          What I&apos;m building now
        </p>
        <h2 className="max-w-2xl font-serif text-3xl font-bold text-brand-dark md:text-4xl">
          The work, shown with its numbers.
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
          <Link
            href="/writing/website-sensing-loop"
            className="block overflow-hidden rounded-2xl border border-brand-dark/10 bg-white"
            aria-label="The website sensing loop, explained"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/essays/website-sensing-loop/loop.svg"
              alt="Diagram of the seven-stage loop that watches my websites"
              className="h-auto w-full"
              loading="lazy"
            />
          </Link>

          <ul className="space-y-5">
            {items.map((it) => {
              const external = it.href.startsWith("http");
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                    className="group block rounded-xl border border-brand-dark/8 bg-brand-card p-6 transition-colors hover:border-brand-blue/40"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      {it.kind}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-bold text-brand-dark group-hover:text-brand-blue">
                      {it.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-gray">{it.body}</p>
                    <p className="mt-3 text-sm font-semibold text-brand-blue">{it.cta} →</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
