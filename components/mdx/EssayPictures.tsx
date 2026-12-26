/** Pictures and notes inside essays, in the site's own look. */

const ASKED = 38;
const RIGHT = 34;

/** The AI copy and a sticky note that always says yes get the same score. */
export function SameScore() {
  return (
    <div
      className="essay-score"
      role="img"
      aria-label={`My AI copy was right ${RIGHT} times out of ${ASKED}. A sticky note that says yes is also right ${RIGHT} times out of ${ASKED}.`}
    >
      {["My AI copy", "A sticky note that says yes"].map((name) => (
        <div key={name}>
          <p>{name}</p>
          <div className="essay-dots">
            {Array.from({ length: ASKED }, (_, i) => (
              <span key={i} className={i < RIGHT ? "lit" : undefined} />
            ))}
          </div>
          <p>
            <strong>{RIGHT}</strong> out of {ASKED}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Check, choose, fix, check again. */
export function CheckLoop() {
  return (
    <div className="essay-loop" role="img" aria-label="Four steps in a circle: check, choose, fix, check again">
      <svg viewBox="0 0 520 420" fill="none">
        <ellipse cx="260" cy="210" rx="165" ry="160" stroke="currentColor" strokeWidth="3" strokeDasharray="0.1 9" strokeLinecap="round" />
        {[
          { x: 260, y: 50, text: "Check" },
          { x: 425, y: 210, text: "Choose" },
          { x: 260, y: 370, text: "Fix" },
          { x: 95, y: 210, text: "Check again" },
        ].map(({ x, y, text }, i) => (
          <g key={text}>
            <rect x={x - 88} y={y - 32} width="176" height="64" rx="32" className={i === 3 ? "essay-loop-last" : "essay-loop-step"} />
            <text x={x} y={y + 9} textAnchor="middle" className={i === 3 ? "essay-loop-last-text" : undefined}>
              {text}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** What was built, and what came back. */
export function BuiltAndBack() {
  return (
    <div
      className="essay-built"
      role="img"
      aria-label="46 websites, 5,325 pages, 661 clicks"
    >
      {[
        ["46", "websites"],
        ["5,325", "pages"],
        ["661", "clicks"],
      ].map(([number, name]) => (
        <p key={name}>
          <strong>{number}</strong> {name}
        </p>
      ))}
    </div>
  );
}

/** A small remark at the end of an essay. */
export function Note({ children }: { children: React.ReactNode }) {
  return <div className="essay-note">{children}</div>;
}
