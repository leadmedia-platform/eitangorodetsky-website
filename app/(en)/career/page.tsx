import type { Metadata } from "next";
import PageSchema from "@/components/global/PageSchema";
import { SITE_NAME } from "@/lib/constants";
import { PERSON_ID } from "@/lib/structured-data";
import Ending from "@/components/site/Ending";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Where I’ve worked. 15 years of marketing. Local businesses, then online gaming, now small businesses again.",
  alternates: { canonical: "/career" },
  openGraph: { title: "Where I’ve worked", url: "/career", type: "profile" },
};

const numbers = [
  { value: "120", label: "people in the largest team I led" },
  { value: "€100M+", label: "a year in marketing budgets" },
  { value: "20+", label: "markets" },
  { value: "180%", label: "organic traffic growth in six months" },
];

const jobs = [
  {
    years: "2026",
    role: "Working for myself",
    place: "Central Coast, Australia",
    text: "Websites, marketing and AI for small businesses.",
  },
  {
    years: "2025",
    role: "A year to learn",
    place: "Travelling",
    text: "Travelled, surfed, and built an AI product from scratch.",
  },
  {
    years: "2023 to 2024",
    role: "Director of Performance Marketing",
    place: "TonyBet",
    text: "Launched six markets. TV, sponsorships, search and paid media.",
  },
  {
    years: "2022 to 2023",
    role: "Chief Product Officer",
    place: "Speed Media Group, Malta",
    text: "Hundreds of websites, and several company acquisitions.",
  },
  {
    years: "2018 to 2022",
    role: "Director of Acquisition",
    place: "Betsson Group, Malta",
    text: "More than 20 markets, over €100 million a year, and a team of 120.",
  },
  {
    years: "2016 to 2018",
    role: "Head of SEO",
    place: "Catena Media, Malta",
    text: "Ran search for a listed company.",
  },
  {
    years: "2014 to 2016",
    role: "Senior SEO specialist",
    place: "888 Holdings, Israel",
    text: "Search, in one of the big companies.",
  },
  {
    years: "2010 to 2014",
    role: "Digital marketing manager",
    place: "Agencies and in-house teams, Israel",
    text: "Local businesses, Google Maps, reviews and leads. The start of all of it.",
  },
];

export default function CareerPage() {
  return (
    <div className="site">
      <PageSchema path="/career" type="ProfilePage" parents={[{ name: "About", path: "/about" }]} mainEntity={{ "@type": "Person", "@id": PERSON_ID, name: SITE_NAME }} metadata={metadata} />
      <section className="opening on-dark">
        <h1 className="display display-1">Where I’ve worked</h1>
        <p className="lead">15 years of marketing. Local businesses, then online gaming, now small businesses again.</p>
        <dl className="numbers">
          {numbers.map((n) => (
            <div key={n.value}>
              <dt>{n.label}</dt>
              <dd>{n.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="band band-white">
        <div className="jobs">
          {jobs.map((job) => (
            <div key={job.years}>
              <span>{job.years}</span>
              <div>
                <h2>{job.role}</h2>
                <p className="jobs-place">{job.place}</p>
                <p>{job.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="after-rows">
          I’ve spoken at SiGMA and the MARE BALTICUM Gaming Summit. The rest is on{" "}
          <a href="https://linkedin.com/in/socialeitan" target="_blank" rel="noopener">
            LinkedIn
          </a>
          .
        </p>
      </section>
      <Ending />
    </div>
  );
}
