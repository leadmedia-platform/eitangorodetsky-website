import type { Metadata } from "next";
import Link from "next/link";
import PageSchema from "@/components/global/PageSchema";
import WhyClientsLeave from "@/components/free-tools/WhyClientsLeave";
import SchemaOrg from "@/components/global/SchemaOrg";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import { PROFESSIONS, TOTAL } from "@/lib/free-tools/clients-leave";
import { getDatasetSchema } from "@/lib/structured-data";

const PATH = "/why-clients-leave";
const CSV = "/data/why-clients-leave.csv";
const TITLE = `Why clients leave: what ${TOTAL.complaints} people said`;
const DESCRIPTION = `What do people complain about after a therapist, dentist, lawyer or builder? Price was the main reason for ${TOTAL.money} of ${TOTAL.complaints}. Guess first, then see the rest.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "article" },
};

const money = (id: string) => PROFESSIONS.find((p) => p.id === id)!.reasons.find((r) => r.id === "money")!.count;

const QUESTIONS = [
  {
    question: "Why do clients leave without saying why?",
    answer:
      "These people told strangers under a video, and some of them wrote that they never told the person they were paying. So ask, before they go. A simple “is this working for you?” is enough.",
  },
  {
    question: "Is price the reason people leave?",
    answer: `Not often, in what we read. Both readings put price or the bill first in ${TOTAL.money} of ${TOTAL.complaints} complaints. For therapists and dentists it was once each. For builders, plumbers and electricians it was ${money("builder")} of 39.`,
  },
  {
    question: "What do people complain about most with a therapist?",
    answer: "Feeling judged, told off or brushed aside: 26 of 92. After that, the feeling that they weren’t getting anywhere: 22 of 92.",
  },
  {
    question: "Can I use these numbers?",
    answer:
      "Yes. Use the numbers and the table, and link to this page so people can see how they were counted. Please keep the part about it being a small count.",
  },
];

const METHOD = [
  "On 29 December 2026 we searched YouTube for videos that help people choose a therapist, a dentist, a lawyer or a tradesperson, with questions such as “how to choose a dentist”.",
  `We gathered ${TOTAL.gathered} public comments from ${TOTAL.gatheredVideos} videos, written between 2019 and 2026.`,
  `A filter kept ${TOTAL.matched} comments where someone writes about a professional they used and something that went wrong. It looks for words such as “my dentist” together with “never”, “rude”, “left”, “late” or “overcharged”.`,
  `From those we took ${TOTAL.read} by chance, with no more than 15 from one video. For builders, plumbers and electricians that was nearly all there was.`,
  "Claude, an AI, read every one of them and wrote down the main reason. A second Claude did it again without seeing the first answers. They gave the same answer for 84% to 90% of the comments.",
  `The numbers here are the ${TOTAL.complaints} comments that both readings saw as a complaint from a real client. When the two readings gave different reasons, we say so.`,
];

export default function WhyClientsLeavePage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Free tools", path: "/free-tools" }]} metadata={metadata} />
      <SchemaOrg
        data={getDatasetSchema({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          csv: CSV,
          datePublished: "2026-12-29",
          period: "2019/2026",
          measured: ["Main reason for the complaint", "Number of people", "Share of complaints"],
          method: METHOD.join(" "),
        })}
      />
      <section className="opening on-dark">
        <h1 className="display display-1">Why do clients leave?</h1>
        <p className="lead">
          Many of them don’t tell you. They tell other people. We counted what {TOTAL.complaints} of them complained about, and for only{" "}
          {TOTAL.money} the main reason was the price.
        </p>
        <WhyClientsLeave />
      </section>
      <section className="band band-mint">
        <h2 className="display">All the numbers</h2>
        <div className="leave-tables">
          {PROFESSIONS.map((p) => (
            <table key={p.id}>
              <caption>
                {p.name[0].toUpperCase() + p.name.slice(1)}: {p.complaints} complaints
              </caption>
              <thead>
                <tr>
                  <th scope="col">Main reason</th>
                  <th scope="col">People</th>
                  <th scope="col">Share</th>
                </tr>
              </thead>
              <tbody>
                {p.reasons.map((r) => (
                  <tr key={r.id}>
                    <td>{r.label}</td>
                    <td>{r.count}</td>
                    <td>{Math.round((100 * r.count) / p.complaints)}%</td>
                  </tr>
                ))}
                <tr>
                  <td>The two readings didn’t agree</td>
                  <td>{p.split}</td>
                  <td>{Math.round((100 * p.split) / p.complaints)}%</td>
                </tr>
              </tbody>
            </table>
          ))}
        </div>
        <p className="after-rows">
          <a href={CSV} download>
            Download the table
          </a>{" "}
          (CSV). You can use it with a link to this page.
        </p>
      </section>
      <section className="band band-white">
        <div className="two two-top">
          <h2 className="display">How did we count?</h2>
          <ol className="method">
            {METHOD.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band band-mint">
        <div className="two two-top">
          <h2 className="display">What can’t it tell you?</h2>
          <div>
            <p className="lead">It can’t tell you how many clients are unhappy. We only looked at people who had something to complain about.</p>
            <p className="lead">
              People who comment on YouTube aren’t everyone. Most of them seem to be in the US, and the videos themselves can put ideas in
              their heads. The filter can also miss a complaint that uses other words.
            </p>
            <p className="lead">
              And it’s a small count, most of all for builders, with 39. So use it to choose what to ask your own clients. We don’t show
              anyone’s words or names here.
            </p>
          </div>
        </div>
      </section>
      <Questions className="band band-white" items={QUESTIONS} />
      <section className="band band-slim band-mint">
        <p className="after-rows">
          If clients leave before they even start, try <Link href="/free-tools/phone-is-ringing">The phone is ringing</Link>. If you’re the
          client, and it’s your marketing agency you want to leave, here’s <Link href="/writing/leave-your-agency">what to take with you</Link>.
        </p>
      </section>
      <Ending />
    </div>
  );
}
