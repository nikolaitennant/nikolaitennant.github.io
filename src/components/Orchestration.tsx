const workflows = {
  alphax: {
    name: "AlphaX",
    question: "How do you find the operating sites behind a company name?",
    steps: [
      ["Profile", "Establish the company’s subsidiaries, trading names, business lines and operating regions. These determine where and how the agents search."],
      ["Discover", "Match the business to sector datasets. In parallel, agents search for operating sites that those datasets miss, following evidence under local and subsidiary names."],
      ["Locate", "Combine the findings, resolve duplicate facilities and establish the most precise supported location. Carry the source, operating status and capacity when available."],
      ["Check coverage", "Compare the sites found with what is known about the business. An unexplained gap sends the agents back out to look again."],
      ["Deliver", "Publish the company’s facility data with its locations, corporate links and evidence. Later runs can update the records as operations change."],
    ],
  },
  scholar: {
    name: "RAG Scholar",
    question: "What evidence supports the model’s answer?",
    steps: [
      ["Retrieve", "Search the uploaded documents for passages relevant to the question, keeping track of where each passage came from."],
      ["Answer", "Give the model the retrieved passages. The document-mode prompt asks it to cite each factual claim and acknowledge gaps in the material."],
      ["Check", "Open the citation to compare the model’s claim with the passage on the original page."],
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
