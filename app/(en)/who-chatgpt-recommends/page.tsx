import type { Metadata } from "next";
import Link from "next/link";
import ChatGPTCoast from "@/components/free-tools/ChatGPTCoast";
import PageSchema from "@/components/global/PageSchema";
import SchemaOrg from "@/components/global/SchemaOrg";
import Ending from "@/components/site/Ending";
import Questions from "@/components/site/Questions";
import { COMPARED, PLACES, TOTAL, TRADES, total } from "@/lib/free-tools/chatgpt-coast";
import { getDatasetSchema } from "@/lib/structured-data";

const PATH = "/who-chatgpt-recommends";
const CSV = "/data/who-chatgpt-recommends-central-coast.csv";
const TITLE = "Who does ChatGPT recommend on the Central Coast?";
const DESCRIPTION = `We asked ChatGPT for a plumber, a dentist and a lawyer on the Central Coast ${TOTAL.answers} times. See the ${TOTAL.businesses} businesses it named, and what they have in common.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "article" },
};

const QUESTIONS = [
  {
    question: "Does this mean they’re the best?",
    answer:
      "No. It means ChatGPT named them on that morning. We didn’t test anyone’s work, and a business that isn’t here can be just as good.",
  },
  {
    question: "Can a business pay to be on this list?",
    answer: "No. Nobody paid to be here and nobody can. We asked the questions, counted the names and published the count.",
  },
  {
    question: "Why isn’t my business here?",
    answer:
      "It may be nothing you did. We found 51 businesses with a Central Coast address, 100 or more Google reviews, at least 4.5 stars and a website. ChatGPT never named 20 of them. Start by asking ChatGPT about your own town, because the names change from one town to the next.",
  },
  {
    question: "Will I get the same names if I ask?",
    answer:
      "Probably some of them. In 5 of our 12 questions the same business came first all ten times. But no two answers were the same, and ChatGPT may know things about you that it didn’t know about us.",
  },
  {
    question: "Can I use these numbers?",
    answer: "Yes. Use the numbers and the table, and link to this page so people can see how they were counted.",
  },
];

const METHOD = [
  "On 30 December 2026, between 7:35 and 7:44 in the morning, we asked ChatGPT 12 questions: four about a plumber, four about a dentist and four about a lawyer. We asked each one ten times.",
  "Each time was a separate question, so it didn’t know what we asked before. ChatGPT could only be told that we’re in Australia, so the town comes from the question.",
  "We used a service called DataForSEO, which saves the answers people see in ChatGPT.",
  "A business counts once in each answer that puts it forward. If its name was written in two ways, we counted it as one. Claude, an AI, did the counting.",
  "One answer about lawyers in Gosford was a list of 25 firms, and 12 of them came up nowhere else. We counted them, but being on a list that long doesn’t say much.",
  "The same morning we saved the Google Maps results for the same three jobs in the same four places, and compared the businesses ChatGPT named with the ones it didn’t.",
  "The comparison only has businesses with a Central Coast address on Google Maps. Seven of the plumbers ChatGPT named don’t show one there, and one wasn’t in our results, so those eight aren’t in it.",
];

export default function WhoChatGPTRecommendsPage() {
  return (
    <div className="site">
      <PageSchema path={PATH} parents={[{ name: "Free tools", path: "/free-tools" }]} metadata={metadata} />
      <SchemaOrg
        data={getDatasetSchema({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          csv: CSV,
          datePublished: "2026-12-30",
          period: "2026-12-30",
          measured: ["Answers that named the business, out of 10 for each question", "Answers that named the business, out of 40"],
          method: METHOD.join(" "),
        })}
      />
      <section className="opening on-dark">
        <h1 className="display display-1">{TITLE}</h1>
        <p className="lead">
          We asked it for a plumber, a dentist and a lawyer, {TOTAL.answers} times. It named {TOTAL.businesses} businesses, and the names
          change with the town you ask about.
        </p>
        <ChatGPTCoast />
      </section>
      <section className="band band-white">
        <h2 className="display">What do they have in common?</h2>
        <p className="lead after-rows">
          More Google reviews, and a high place on Google Maps. The star rating was almost the same for everyone.
        </p>
        <div className="leave-tables coast-compare">
          <table>
            <caption>How many Google reviews they have (the one in the middle: half have more, half have fewer)</caption>
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">Named</th>
                <th scope="col">Never named</th>
              </tr>
            </thead>
            <tbody>
              {COMPARED.map((c) => (
                <tr key={c.trade}>
                  <td>{c.trade}</td>
                  <td>{c.reviewsNamed}</td>
                  <td>{c.reviewsNever}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table>
            <caption>In the first ten on Google Maps, in at least one of our searches</caption>
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">Named</th>
                <th scope="col">Never named</th>
              </tr>
            </thead>
            <tbody>
              {COMPARED.map((c) => (
                <tr key={c.trade}>
                  <td>{c.trade}</td>
                  <td>{c.topNamed}%</td>
                  <td>{c.topNever}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="after-rows">
          That doesn’t prove the reviews are the reason. A business with 200 reviews has often been good for a long time.
        </p>
      </section>
      <section className="band band-mint">
        <div className="two two-top">
          <h2 className="display">What can you do with this?</h2>
          <ol className="method">
            <li>
              <b>Look after your own town first.</b> {TOTAL.oneQuestion} of the {TOTAL.businesses} businesses were named for only one of the four places. For
              Gosford, Wyong and Terrigal, 25 of the 27 top-three places on Google Maps belonged to businesses that ChatGPT named too.
            </li>
            <li>
              <b>Keep asking for reviews.</b> When ChatGPT gave a rating and a number of reviews, it was exactly what Google showed 375 times out of
              423. Here’s <Link href="/writing/more-google-reviews">how to ask</Link>.
            </li>
            <li>
              <b>Have your own website.</b> Of the 80 businesses, 79 were on Google Maps, and all 79 had a website there. And when ChatGPT showed where it got an
              answer, 3 out of 4 links went to the website of a business it named.
            </li>
            <li>
              <b>Check your phone number.</b> In four answers, ChatGPT put one plumber’s phone number and website under another plumber’s name. Ask
              it for your number, then call it.
            </li>
          </ol>
        </div>
        <p className="after-rows">
          The longer answer is here: <Link href="/writing/chatgpt-recommend-your-business">how to get ChatGPT to recommend your business</Link>.
        </p>
      </section>
      <section className="band band-white">
        <h2 className="display">All the names</h2>
        <p className="after-rows">How many answers named each business, out of ten for each place. When two are equal, they’re in alphabetical order.</p>
        <div className="coast-tables leave-tables">
          {TRADES.map((t) => {
            const once = t.businesses.filter((b) => total(b) === 1);
            return (
              <div key={t.id} id={t.plural}>
                <table>
                  <caption>{t.plural[0].toUpperCase() + t.plural.slice(1)}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Business</th>
                      {PLACES.map((p) => (
                        <th key={p} scope="col">
                          {p}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.businesses
                      .filter((b) => total(b) > 1)
                      .map((b) => (
                        <tr key={b.name}>
                          <td>{b.name}</td>
                          {b.named.map((n, i) => (
                            <td key={PLACES[i]} className={n ? undefined : "is-none"}>
                              {n}
                            </td>
                          ))}
                        </tr>
                      ))}
                  </tbody>
                </table>
                <p className="coast-once">Named in one answer: {once.map((b) => b.name).join(", ")}.</p>
              </div>
            );
          })}
        </div>
        <p className="after-rows">
          <a href={CSV} download>
            Download the table
          </a>{" "}
          (CSV). If something about your business is wrong here, <Link href="/contact">tell me</Link> and I’ll fix it.
        </p>
      </section>
      <section className="band band-mint">
        <div className="two two-top">
          <h2 className="display">How did we count?</h2>
          <ol className="method">
            {METHOD.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band band-white">
        <div className="two two-top">
          <h2 className="display">What can’t it tell you?</h2>
          <div>
            <p className="lead">Who’s good. We counted names, and we didn’t check anyone’s work.</p>
            <p className="lead">
              It’s also one morning. ChatGPT changes its answers, so we’ll ask the same questions every month and see who stays. The Google Maps
              places can be different on your phone too.
            </p>
          </div>
        </div>
      </section>
      <Questions className="band band-mint" items={QUESTIONS} />
      <Ending />
    </div>
  );
}
