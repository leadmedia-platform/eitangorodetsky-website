const jobs = [
  { kind: "An ad", title: "Emergency plumber, open now", state: "waiting" },
  { kind: "A page", title: "How to choose a wedding florist", state: "Approved" },
  { kind: "A reply", title: "Yes, we can come on Tuesday.", state: "Done" },
];

/** A picture of the command center. Every job on it is made up. */
export default function CommandCenter() {
  return (
    <div
      className="command"
      role="img"
      aria-label="An example of the command center, with made-up jobs: an ad waiting for a yes, an approved page and a finished reply"
    >
      {jobs.map((job) => (
        <div key={job.kind} className="command-job">
          <div>
            <small>{job.kind}</small>
            <strong>{job.title}</strong>
          </div>
          {job.state === "waiting" ? (
            <div className="command-choices">
              <span className="command-yes">Approve</span>
              <span>Reject</span>
              <span>Ask for more</span>
            </div>
          ) : (
            <span className="command-state">{job.state}</span>
          )}
        </div>
      ))}
    </div>
  );
}
