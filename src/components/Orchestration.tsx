const steps = [
  ["Retrieve", "The agent can search the readings assigned to a class, open a specific page or read around a quotation."],
  ["Answer", "It drafts an explanation using the passages it found and attaches quotations to the claims they support."],
  ["Check", "The service matches each quotation to the source text. A second model call checks whether the evidence answers the question. Readers can open the page and judge for themselves."],
];

export default function Orchestration() {
  return (
    <details className="role-workflow">
      <summary>How RAG Scholar uses sources</summary>
      <dl>{steps.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
    </details>
  );
}
