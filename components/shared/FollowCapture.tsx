import { SOCIAL_LINKS } from "@/lib/constants";

const linkedin = SOCIAL_LINKS.find((s) => s.label === "LinkedIn");

/** End-of-essay capture: a plain follow link, no form, no email ask. */
export default function FollowCapture() {
  if (!linkedin) return null;
  return (
    <aside className="mt-8 rounded-xl border border-brand-blue/25 bg-brand-blue/[0.04] p-6">
      <p className="font-serif text-lg font-bold text-brand-dark">
        Enjoyed this? Follow along.
      </p>
      <p className="mt-1 text-sm text-brand-gray">
        I post new essays and the numbers behind them on LinkedIn as they
        happen.
      </p>
      <a
        href={linkedin.href}
        target="_blank"
        rel="noopener"
        className="mt-4 inline-block rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        Follow on LinkedIn →
      </a>
    </aside>
  );
}
