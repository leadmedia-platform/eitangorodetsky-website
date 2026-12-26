import type { Lang } from "@/lib/i18n";

const WORDS = {
  en: {
    label:
      "An example of the command center, with made-up jobs: an ad waiting for a yes, an approved page and a finished reply",
    choices: ["Approve", "Reject", "Ask for more"],
    jobs: [
      { kind: "An ad", title: "Emergency plumber, open now", state: "waiting" },
      { kind: "A page", title: "How to choose a wedding florist", state: "Approved" },
      { kind: "A reply", title: "Yes, we can come on Tuesday.", state: "Done" },
    ],
  },
  he: {
    label: "דוגמה למרכז השליטה, עם משימות מומצאות: מודעה שמחכה לאישור, עמוד מאושר ותשובה שנשלחה",
    choices: ["לאשר", "לדחות", "לבקש עוד"],
    jobs: [
      { kind: "מודעה", title: "אינסטלטור חירום, זמין עכשיו", state: "waiting" },
      { kind: "עמוד", title: "איך בוחרים מעצב פרחים לחתונה", state: "אושר" },
      { kind: "תשובה", title: "כן, אפשר לבוא ביום שלישי.", state: "בוצע" },
    ],
  },
};

/** A picture of the command center. Every job on it is made up. */
export default function CommandCenter({ lang = "en" }: { lang?: Lang }) {
  const { label, choices, jobs } = WORDS[lang];
  return (
    <div
      className="command"
      role="img"
      aria-label={label}
    >
      {jobs.map((job) => (
        <div key={job.kind} className="command-job">
          <div>
            <small>{job.kind}</small>
            <strong>{job.title}</strong>
          </div>
          {job.state === "waiting" ? (
            <div className="command-choices">
              <span className="command-yes">{choices[0]}</span>
              <span>{choices[1]}</span>
              <span>{choices[2]}</span>
            </div>
          ) : (
            <span className="command-state">{job.state}</span>
          )}
        </div>
      ))}
    </div>
  );
}
