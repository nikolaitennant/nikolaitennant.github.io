const workflows = {
  alphax: {
    name: "AlphaX",
    question: "How do you build a reliable record of a company’s facilities?",
    steps: [
      ["Discover", "Profile the company and its subsidiaries, then search registries and filings for candidate sites. Capture the source and what it says about each facility."],
      ["Compare", "Names and addresses vary across sources. Entity matching helps decide whether two records describe the same site."],
      ["Review", "A location is more useful when someone can trace it back to the source and check which company operates it."],
    ],
  },
  scholar: {
    name: "RAG Scholar",
    question: "Where in my notes is this explained?",
    steps: [
      ["Retrieve", "Search the material uploaded for the student’s class and collect the passages relevant to their question."],
      ["Answer", "Give the model the passages and the question so it can write an answer grounded in the course material."],
      ["Verify", "Return the document and page citation alongside the answer so the student can check the passage."],
    ],
  },
};

export default function Orchestration({ example }: { example: keyof typeof workflows }) {
  const workflow = workflows[example];
  return (
    <details className="role-workflow">
      <summary>How the {workflow.name} workflow works</summary>
      <p>{workflow.question}</p>
      <dl>{workflow.steps.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
    </details>
  );
}
