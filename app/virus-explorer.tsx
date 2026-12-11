'use client';

import { useEffect, useRef, useState } from 'react';
import { sources } from './data';
import { references } from './dashboard-data';
import { ExternalLink } from './tracker-panels';

const ictv = {
  title: 'ICTV Pneumoviridae report',
  url: 'https://ictv.global/report/chapter/pneumoviridae/pneumoviridae',
};

const proteins = [
  { id: 'F', name: 'Fusion protein', location: 'Lipid envelope', position: [521, 76], target: [427, 119], text: 'Helps the viral and host cell membranes merge during entry.' },
  { id: 'G', name: 'Attachment glycoprotein', location: 'Lipid envelope', position: [148, 78], target: [248, 115], text: 'A surface glycoprotein involved in attachment to host cells.' },
  { id: 'SH', name: 'Small hydrophobic protein', location: 'Lipid envelope', position: [563, 166], target: [455, 174], text: 'A small membrane protein embedded in the viral envelope.' },
  { id: 'M', name: 'Matrix protein', location: 'Under the envelope', position: [132, 173], target: [217, 197], text: 'Forms a layer under the membrane and helps organize the particle.' },
  { id: 'M2-1', name: 'Transcription factor M2-1', location: 'Inside the particle', position: [130, 268], target: [231, 257], text: 'Helps the viral polymerase continue copying viral RNA into transcripts.' },
  { id: 'N', name: 'Nucleoprotein', location: 'RNA complex', position: [173, 340], target: [281, 276], text: 'Coats the RNA genome and forms the nucleocapsid.' },
  { id: 'P', name: 'Phosphoprotein', location: 'RNA complex', position: [561, 250], target: [402, 251], text: 'Works with the polymerase and helps maintain its association with the RNA complex.' },
  { id: 'L', name: 'Large polymerase', location: 'RNA complex', position: [525, 332], target: [374, 254], text: 'The enzyme that copies viral RNA and produces viral transcripts.' },
  { id: 'M2-2', name: 'Regulatory protein M2-2', location: 'Encoded regulator', position: [510, 400], target: null, text: 'Regulates RNA synthesis in infected cells. The callout sits outside the particle because it represents a regulatory role.' },
] as const;

type Protein = (typeof proteins)[number];
const groups = [
  { name: 'Envelope', ids: ['F', 'G', 'SH'] },
  { name: 'Particle interior', ids: ['M', 'M2-1', 'N', 'P', 'L'] },
  { name: 'Encoded regulator', ids: ['M2-2'] },
];
const width = 680;
const height = 440;
const cx = 338;
const cy = 216;

function drawVirion(context: CanvasRenderingContext2D, selected: Protein) {
  context.setTransform(2, 0, 0, 2, 0, 0);
  context.clearRect(0, 0, width, height);

  function disk(x: number, y: number, radius: number, fill: string | CanvasGradient, stroke?: string, lineWidth = 1) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = lineWidth;
      context.stroke();
    }
  }

  const fill = context.createRadialGradient(cx - 27, cy - 35, 8, cx, cy, 128);
  fill.addColorStop(0, '#ffffff');
  fill.addColorStop(1, '#eaf1f8');
  disk(cx, cy, 153, '#edf4fa', '#dce7f1');
  disk(cx, cy, 128, fill, '#456d90', 3);
  disk(cx, cy, 117, 'transparent', '#90acc1', 2);

  for (let index = 0; index < 72; index += 1) {
    const theta = index / 72 * 2 * Math.PI;
    disk(cx + Math.cos(theta) * 122.5, cy + Math.sin(theta) * 122.5, 1.75, '#90acc1');
  }
  for (let index = 0; index < 37; index += 1) {
    context.save();
    context.translate(cx, cy);
    context.rotate((index + 0.4) / 37 * 2 * Math.PI);
    context.fillStyle = selected.id === 'M' ? '#845221' : '#c1a17e';
    context.beginPath();
    context.roundRect(107, -3.5, 8, 7, 2.5);
    context.fill();
    context.restore();
  }

  // The three glyphs distinguish membrane proteins without depicting molecular geometry.
  const surface = ['F', 'G', 'SH'] as const;
  for (let index = 0; index < 27; index += 1) {
    const protein = surface[index % surface.length];
    const theta = (index + 0.25) / 27 * 2 * Math.PI;
    const isActive = selected.id === protein;
    const color = isActive ? '#1f6391' : '#6c91ad';
    context.save();
    context.translate(cx, cy);
    context.rotate(theta);
    context.strokeStyle = color;
    context.lineCap = 'round';
    context.lineWidth = isActive ? 3.5 : 2;
    context.beginPath();
    context.moveTo(127, 0);
    context.lineTo(protein === 'SH' ? 135 : 146, 0);
    context.stroke();
    if (protein === 'F') {
      disk(149, -3, 5, '#f8fbff', color, 2);
      disk(149, 3, 5, '#f8fbff', color, 2);
    } else if (protein === 'G') {
      disk(149, 0, 5.3, '#dcecf7', color, 2);
    } else {
      disk(135, 0, 2.7, color);
    }
    context.restore();
  }

  const rna = new Path2D('M280 159 C292 145 316 143 337 151 S383 160 393 177 C403 196 366 207 339 201 S276 192 260 211 C244 230 269 254 299 246 S348 235 355 256 C361 276 331 292 301 281 S270 273 253 284');
  context.strokeStyle = selected.id === 'N' ? '#b0cee6' : '#d7e5f0';
  context.lineWidth = 13;
  context.stroke(rna);
  context.strokeStyle = '#3f6083';
  context.lineWidth = 3;
  context.stroke(rna);
  context.lineCap = 'round';
  context.setLineDash([1, 10]);
  context.lineWidth = selected.id === 'N' ? 7 : 5;
  context.stroke(rna);
  context.setLineDash([]);

  for (const [x, y] of [[233, 253], [239, 271], [257, 290]]) {
    disk(x, y, 4.4, selected.id === 'M2-1' ? '#7c4d23' : '#b88d64');
  }
  disk(374, 255, selected.id === 'L' ? 16 : 14, '#e5eef8', '#35587c', 2);
  disk(379, 247, 9, '#5b80a5');
  disk(395, 253, selected.id === 'P' ? 8 : 6, '#3580a8', '#f7fbff', 1.5);
  disk(407, 253, 4, '#6da7c3');

  for (const protein of proteins) {
    if (!protein.target) continue;
    const [mx, my] = protein.position;
    const [ax, ay] = protein.target;
    context.strokeStyle = protein.id === selected.id ? '#1f6391' : '#839aad';
    context.lineWidth = protein.id === selected.id ? 2.25 : 1.2;
    context.beginPath();
    context.moveTo(ax, ay);
    context.lineTo((mx + ax) / 2, my);
    context.lineTo(mx, my);
    context.stroke();
    disk(ax, ay, 3.5, '#41698e', '#ffffff', 1.2);
  }
}

export function VirusExplorer() {
  const [selected, setSelected] = useState<Protein>(proteins[0]);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (context) drawVirion(context, selected);
  }, [selected]);

  return <section className="home-panel" aria-labelledby="structure-heading">
    <div className="home-panel-header">
      <div><h2 id="structure-heading">aMPV protein explorer</h2>
        <p>Select a label or protein to see where it is found and what it does.</p></div>
      <span className="schematic-label">9 encoded proteins · conceptual cutaway</span>
    </div>
    <div className="virion-layout">
      <div className="virion-figure">
        <canvas ref={canvas} width={width * 2} height={height * 2} aria-hidden="true" />
        {proteins.map((protein) => <button type="button" className={`virion-marker${protein.target ? '' : ' regulator-marker'}`} key={protein.id}
          style={{ left: `${protein.position[0] / width * 100}%`, top: `${protein.position[1] / height * 100}%` }}
          aria-label={`Highlight ${protein.id} on diagram`} aria-pressed={selected.id === protein.id} tabIndex={-1}
          onClick={() => setSelected(protein)}>{protein.id}</button>)}
      </div>
      <div className="virion-detail">
        <div className="protein-groups" role="group" aria-label="Encoded proteins">
          {groups.map((group) => <div className="protein-group" key={group.name}>
            <p>{group.name}</p>
            <div className="filter-chips">{proteins.filter((protein) => group.ids.includes(protein.id)).map((protein) =>
              <button key={protein.id} type="button" aria-pressed={selected.id === protein.id}
                onClick={() => setSelected(protein)}>{protein.id}</button>)}</div>
          </div>)}
        </div>
        <div className="virion-description" aria-live="polite">
          <p className="protein-location">{selected.location}</p>
          <h3>{selected.name}</h3>
          <p>{selected.text}</p>
        </div>
        <p className="structure-note">The diagram shows relative locations. The particle and proteins are drawn out of scale.</p>
        <ExternalLink source={ictv} />
      </div>
    </div>
  </section>;
}

const subtypes = [
  {
    code: 'A', summary: 'Reported in U.S. poultry during the 2023–2024 outbreak. Clinical reports include commercial chickens and turkeys.',
    hosts: [
      ['Chickens', 'Documented disease', 'Commercial flocks in California.'],
      ['Turkeys', 'Documented disease', 'Commercial flocks in California and other U.S. states.'],
    ],
    source: sources.duhanStudy,
  },
  {
    code: 'B', summary: 'Early U.S. reports documented subtype B in turkey and chicken flocks during the 2024 outbreak.',
    hosts: [
      ['Chickens', 'Documented disease', 'Commercial flocks in the U.S. outbreak.'],
      ['Turkeys', 'Documented disease', 'Commercial flocks in the U.S. outbreak.'],
      ['Guinea fowl', 'Limited reports', 'Subtype B has been reported in birds with respiratory signs.'],
    ],
    source: { title: 'Luqman, Duhan et al. (2024), first U.S. subtype B report', url: 'https://doi.org/10.3390/v16040508' },
  },
  {
    code: 'C', summary: 'Historically reported in U.S. turkeys. Subtype C has also been reported in ducks and some wild birds.',
    hosts: [
      ['Turkeys', 'Documented disease', 'Historical U.S. poultry outbreaks.'],
      ['Domestic ducks', 'Documented disease', 'Field reports include Muscovy ducks outside the U.S.'],
      ['Wild waterfowl', 'Detections reported', 'Evidence varies by species and surveillance study.'],
    ],
    source: references.stateReports,
  },
  {
    code: 'D', summary: 'Historical isolates came from French turkey flocks. Field evidence for other bird species is limited.',
    hosts: [
      ['Turkeys', 'Historical detection', 'Subtype D identified in isolates from France.'],
      ['Other avian species', 'Limited evidence', 'Available field reports leave susceptibility unresolved.'],
    ],
    source: sources.duhanStudy,
  },
] as const;

export function SubtypeExplorer() {
  const [selected, setSelected] = useState<(typeof subtypes)[number]>(subtypes[0]);

  return <section className="home-panel" aria-labelledby="subtypes-heading">
    <div className="home-panel-header">
      <div><h2 id="subtypes-heading">Subtypes and avian hosts</h2><p>Compare published host evidence for the four conventional aMPV subtypes.</p></div>
    </div>
    <div className="subtype-layout">
      <div className="subtype-controls">
        <div className="filter-chips" role="group" aria-label="aMPV subtype">{subtypes.map((subtype) =>
          <button key={subtype.code} type="button" aria-pressed={selected.code === subtype.code} onClick={() => setSelected(subtype)}>
            Subtype {subtype.code}
          </button>)}</div>
        <p>{selected.summary}</p>
        <ExternalLink source={selected.source} />
      </div>
      <div className="subtype-hosts" aria-live="polite">
        <h3>Host evidence for subtype {selected.code}</h3>
        <ul>{selected.hosts.map(([species, evidence, description]) => <li key={species}>
          <span><strong>{species}</strong><small>{description}</small></span><span className="badge host-evidence">{evidence}</span>
        </li>)}</ul>
        <p className="tool-note">Where reports are limited, susceptibility and resistance remain undetermined.</p>
        {selected.source !== references.stateReports && <ExternalLink source={{ ...references.stateReports, title: 'Review of host evidence across subtypes' }} />}
      </div>
    </div>
  </section>;
}
