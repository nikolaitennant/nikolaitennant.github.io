const steps = [
  ["Retrieve", "Search the uploaded documents for passages relevant to the question, keeping track of where each passage came from."],
  ["Answer", "Give the model the retrieved passages. The document-mode prompt asks it to cite each factual claim and acknowledge gaps in the material."],
  ["Check", "Open the citation to compare the model’s claim with the passage on the original page."],
];

export default function Orchestration() {
  return (
    <details className="role-workflow">
      <summary>How RAG Scholar uses sources</summary>
      <p>What evidence supports the model’s answer?</p>
      <dl>{steps.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
    </details>
  );
}
