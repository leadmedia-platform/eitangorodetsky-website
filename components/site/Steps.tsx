export interface StepLine {
  title: string;
  text: string;
}

/** A process, one step a row. */
export default function Steps({ steps }: { steps: StepLine[] }) {
  return (
    <ol className="how">
      {steps.map((step) => (
        <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
