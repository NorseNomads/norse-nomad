import React, { useState } from 'react';
import { atlasLand } from './atlas-land.js';
import './atlas-map.css';

// Approximate locations. Island/region entries use representative named sites.
const pins = [
  [-6.27, 53.35, 0, 2.0],
  [-1.08, 53.96, 1.4, -1.1],
  [9.57, 54.49, 1, 1.5],
  [17.54, 59.33, 1, 0],
  [-21.13, 64.26, 0, 0, 'Þingvellir'],
  [-45.52, 61.16, 0, 0, 'Qassiarsuk / Brattahlíð'],
  [-55.53, 51.59, 0, 0],
  [-4.69, 54.22, -1, -2.6, 'Peel'],
  [10.10, 59.04, -1.2, -1.1],
];
const regions = [
  { label:'Overview', box:'109 14 102 43', indices:[0,1,2,3,4,5,6,7,8], radius:1.52, spread:1.85 },
  { label:'North Atlantic', box:'116 17 52 28', indices:[4,5,6], radius:1.40, spread:1 },
  { label:'Europe', box:'169 24 34 21', indices:[0,1,2,3,7,8], radius:1.00, spread:1 },
];

export default function AtlasMap({ places }) {
  const [viewIndex, setViewIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const view = regions[viewIndex];
  const place = places[selected];
  const markerLabel = (i) => pins[i][4] ? places[i].name + ' (' + pins[i][4] + ')' : places[i].name;
  return <section className="atlas-map-panel" aria-labelledby="atlas-map-title">
    <header><p className="atlas-map-kicker">VIKING-AGE GEOGRAPHY</p><h2 id="atlas-map-title">Explore the map</h2>
      <p>Choose a view, then select a numbered pin or a place name.</p></header>
    <div className="atlas-region-buttons" aria-label="Map view">
      {regions.map((region, idx) => <button key={region.label} type="button" aria-pressed={viewIndex === idx}
          onClick={() => { setViewIndex(idx); if (!region.indices.includes(selected)) setSelected(region.indices[0]); }}>{region.label}</button>)}
    </div>
    <svg className="atlas-geography" viewBox={view.box} role="group" aria-label={'Historical places map: ' + view.label}>
      <path className="atlas-map-land" d={atlasLand} aria-hidden="true"/>
      {view.indices.map(i => {
        const [lon, lat, dx, dy] = pins[i];
        const x=lon+180, y=90-lat, cx=x+dx*view.spread, cy=y+dy*view.spread;
        return <g key={i} className="atlas-map-pin" role="button" tabIndex={0} aria-pressed={selected === i}
            aria-label={markerLabel(i) + ' map pin'} onClick={() => setSelected(i)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(i); } }}>
          <title>{markerLabel(i)}</title>
          {(dx || dy) ? <><line x1={x} y1={y} x2={cx} y2={cy}/><circle className="atlas-map-dot" cx={x} cy={y} r={view.radius*0.23}/></> : null}
          <circle className="atlas-pin-target" cx={cx} cy={cy} r={view.radius*1.23}/>
          <circle className="atlas-pin-body" cx={cx} cy={cy} r={view.radius}/>
          <text x={cx} y={cy} fontSize={view.radius*1.3} textAnchor="middle" dominantBaseline="central" aria-hidden="true">{i+1}</text>
        </g>;
      })}
    </svg>
    <div className="atlas-map-places" aria-label="Places in this view">
      {view.indices.map(i => <button type="button" key={i} aria-pressed={selected === i} onClick={() => setSelected(i)}>{i+1}. {places[i].name}</button>)}
    </div>
    <article className="atlas-map-detail" aria-live="polite">
      <small>{place.region} / {place.type}</small><h3>{markerLabel(selected)}</h3>
      <p>{place.text}</p><a href={place.link}>Read about {place.name} →</a>
    </article>
    <p className="atlas-map-credit">Locations are approximate. Coastlines are modern and no historical borders or routes are shown. Basemap: <a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth</a>.</p>
  </section>;
}
