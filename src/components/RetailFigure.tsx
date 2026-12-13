export default function RetailFigure() {
  const inputs = [17, 27, 37, 47, 57], hidden = [24, 37, 50];
  return (
    <figure className="retail-figure" data-pip-view="tesco-mobile">
      <svg viewBox="-8 0 408 90" role="img" aria-label="An autoencoder learned embeddings from five million customers’ data. With few repeat purchases to learn from, the assortment model used those embeddings as one input to help select a range of phones for limited shop space.">
        <g fill="none" stroke="currentColor" strokeWidth="1.1">
          {[19, 29, 39, 49].map(y => <path key={y} d={`M12 ${y}h38m4 0h13`} />)}
          <path d="M76 37h23m-4-3 4 3-4 3M207 37h23m-4-3 4 3-4 3M286 37h23m-4-3 4 3-4 3" />
          <g opacity=".48">{inputs.flatMap((y,i) => hidden.map((h,j) => <path key={i+"-"+j} d={`M112 ${y}L136 ${h}L157 37L178 ${h}L198 ${y}`} />))}</g>
          <g fill="currentColor">{inputs.map(y => <g key={y}><circle cx="112" cy={y} r="2.3"/><circle cx="198" cy={y} r="2.3"/></g>)}{hidden.map(y => <g key={y}><circle cx="136" cy={y} r="2"/><circle cx="178" cy={y} r="2"/></g>)}<circle cx="157" cy="37" r="3.1"/></g>
          <path d="M258 22l15 15-15 15-15-15z" />
          <path d="M252 37h12M258 31v12" opacity=".48" />
          {[323, 347, 371].map((x,i) => <g key={x}><rect x={x} y={18+i*2} width={18+i} height={35-i*2} rx="2.2" /><path d={`M${x+6} ${22+i*2}h6`}/></g>)}
        </g>
        <g fill="currentColor" fontSize="9.4" textAnchor="middle"><text x="39" y="77">Customer data (5M)</text><text x="155" y="77">Autoencoder embeddings</text><text x="258" y="77">Assortment logic</text><text x="356" y="77">Handset range</text></g>
      </svg>
      <figcaption>Customer embeddings were one input to Tesco Mobile’s in-store range model.</figcaption>
    </figure>
  );
}
