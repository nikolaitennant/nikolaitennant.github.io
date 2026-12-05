"use client";

import { useState } from "react";
import Image from "next/image";

const maps = [
  { year: 1975, width: 1431, height: 485, range: "1.64 to 44.19" },
  { year: 1995, width: 1269, height: 513, range: "1.66 to 74.51" },
  { year: 2014, width: 1132, height: 616, range: "0.57 to 49.91" },
];

export default function CityReportMaps() {
  const [map, select] = useState(maps[0]);
  const source = "/reports/figures/city-" + map.year + ".webp";
  return (
    <figure className="report-figure city-report-map">
      <fieldset>
        <legend>Map year</legend>
        {maps.map(item => (
          <label key={item.year}>
            <input type="radio" name="map-year" checked={map === item} onChange={() => select(item)} />
            <span>{item.year}</span>
          </label>
        ))}
      </fieldset>
      <a href={source} aria-label={`Open the full-size ${map.year} map`}>
        <Image src={source} width={map.width} height={map.height} alt={`Map of reporting US cities in ${map.year}, with homicide rates ranging from ${map.range} per 100,000 residents.`} sizes="(max-width: 767px) 92vw, 45rem" />
      </a>
      <figcaption aria-live="polite">{map.year}. Among the reporting cities, homicide rates ranged from {map.range} per 100,000 residents.</figcaption>
    </figure>
  );
}
