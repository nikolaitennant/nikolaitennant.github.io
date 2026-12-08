const label = "Very simplified view of the system. A company goes to extraction agents, then to validation agents, then to analyst approval and delivery. Validation can send a company back to extraction.";
const steps = ["Company", "Extraction agents", "Validation agents", "Approval and delivery"];

export default function SystemFigure() {
  const across = [[116, 34], [144, 34], [116, 55], [144, 55]];
  const down = [[30, 78], [58, 78], [30, 99], [58, 99]];
  return (
    <figure className="retail-figure system-figure">
      <svg className="system-across" viewBox="0 0 368 92" role="img" aria-label={label}>
        <g fill="none" stroke="currentColor" strokeWidth="1.1">
          <rect x="28" y="30" width="24" height="28" rx="2.2" />
          <path d="M34 37h4m4 0h4M34 44h4m4 0h4M34 51h4m4 0h4" />
          <path d="M62 44h36m-4-3 4 3-4 3M158 44h38m-4-3 4 3-4 3M250 44h40m-4-3 4 3-4 3" />
          <g opacity=".48">{across.map(([x, y]) => <path key={x + "-" + y} d={`M130 44L${x} ${y}`} />)}</g>
          <g fill="currentColor">{across.map(([x, y]) => <circle key={x + "-" + y} cx={x} cy={y} r="2.3" />)}<circle cx="130" cy="44" r="3.1" /></g>
          <circle cx="225" cy="44" r="13" />
          <path d="M219 44.5l4.2 4.2 8-9" />
          <rect x="304" y="30" width="24" height="28" rx="2.2" />
          <path d="M309 37h14M309 44h14M309 51h9" />
          <path d="M225 27C225 11 130 11 130 26" strokeDasharray="3 2.6" />
          <path d="M127 22l3 4 3-4" />
        </g>
        <g fill="currentColor" fontSize="9.4" textAnchor="middle">
          <text x="177.5" y="9" fontSize="8">sent back</text>
          {[40, 130, 225, 316].map((x, i) => <text key={x} x={x} y="80">{steps[i]}</text>)}
        </g>
      </svg>
      <svg className="system-down" viewBox="0 0 168 240" role="img" aria-label={label}>
        <g fill="none" stroke="currentColor" strokeWidth="1.1">
          <rect x="32" y="10" width="24" height="28" rx="2.2" />
          <path d="M38 17h4m4 0h4M38 24h4m4 0h4M38 31h4m4 0h4" />
          <path d="M44 45v19m-3-4 3 4 3-4M44 109v21m-3-4 3 4 3-4M44 173v21m-3-4 3 4 3-4" />
          <g opacity=".48">{down.map(([x, y]) => <path key={x + "-" + y} d={`M44 88L${x} ${y}`} />)}</g>
          <g fill="currentColor">{down.map(([x, y]) => <circle key={x + "-" + y} cx={x} cy={y} r="2.3" />)}<circle cx="44" cy="88" r="3.1" /></g>
          <circle cx="44" cy="152" r="13" />
          <path d="M38 152.5l4.2 4.2 8-9" />
          <rect x="32" y="202" width="24" height="28" rx="2.2" />
          <path d="M37 209h14M37 216h14M37 223h9" />
          <path d="M31 150C11 142 9 104 22 92" strokeDasharray="3 2.6" />
          <path d="M22 92l-5 .5M22 92l-1.3 4.8" />
        </g>
        <g fill="currentColor" fontSize="9.4">
          <text x="7" y="123" fontSize="8" textAnchor="middle" transform="rotate(-90 7 123)">sent back</text>
          {[27, 91, 155, 219].map((y, i) => <text key={y} x="70" y={y}>{steps[i]}</text>)}
        </g>
      </svg>
      <figcaption>A very simplified view of the system</figcaption>
    </figure>
  );
}
