'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
import { evidence, sources } from './data';
import {
  biosecurityChecks, coldChainChecks, diagnosticBriefs, efficacyBriefs, permitChecklist,
  references, regulatoryMilestones, stateTiles, subtypeBriefs, timeline, timelineFilters,
  type Brief, type Reference, type TimelineFilter,
} from './dashboard-data';
import { formatMoney, formatNumber, numericField, saveTextFile, type TrackerTools } from './tracker-tools';

export function ExternalLink({ source }: { source: Reference }) {
  return <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} <span aria-hidden="true">↗</span></a>;
}

function BriefCards({ items }: { items: Brief[] }) {
  return <div className="evidence-list">{items.map((item) => <article className="evidence-card" key={item.title}>
    <p className="eyebrow">{item.label}</p>
    <h3>{item.title}</h3>
    <p>{item.description}</p>
    {item.source && <ExternalLink source={item.source} />}
  </article>)}</div>;
}

export function ViewHeading({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <div className="section-header"><div>
    <h2 id={`${id}-heading`} tabIndex={-1}>{title}</h2>
    <p>{children}</p>
  </div></div>;
}

function NumberField({ label, value, onChange, min = 0, max, step = 1 }: {
  label: string; value: string; onChange: (value: string) => void; min?: number; max?: number; step?: number;
}) {
  return <label className="form-field">
    <span>{label}</span>
    <input type="number" min={min} max={max} step={step} value={value} onChange={(event) => onChange(event.target.value)} />
  </label>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div><dt>{label}</dt><dd>{value}</dd></div>;
}

export function EfficacyEvidence() {
  return <div className="feature-stack">
    <div className="panel-heading"><h3>Clinical evidence</h3><p>Studies differ in product, flock, endpoint and follow-up. Review the study conditions before comparing outcomes.</p></div>
    <BriefCards items={efficacyBriefs} />
  </div>;
}

export function DosingPanel({ tools }: { tools: TrackerTools }) {
  const { dosing, setDosing, doses, vials } = tools;
  return <>
    <ViewHeading id="dosing" title="Dosing Calculator">Estimate how many vials to order for a plan you already have.</ViewHeading>
    <div className="feature-stack">
      <div className="tool-card">
        <h3>Vial requirement</h3>
        <div className="tool-fields">
          <NumberField label="Birds in the flock" value={dosing.birds} min={1} max={10000000} onChange={(birds) => setDosing({ ...dosing, birds })} />
          <NumberField label="Labeled doses per vial" value={dosing.vial} min={1} max={1000000} onChange={(vial) => setDosing({ ...dosing, vial })} />
          <NumberField label="Planned doses per bird" value={dosing.perBird} min={1} max={100} onChange={(perBird) => setDosing({ ...dosing, perBird })} />
        </div>
        <dl className="metrics" aria-live="polite">
          <Metric label="Total doses" value={doses === null ? '—' : formatNumber(doses)} />
          <Metric label="Whole vials required" value={vials === null ? '—' : formatNumber(vials)} />
        </dl>
        <p className="tool-note">Use the supplier’s current label and your veterinarian’s plan for preparation, administration, and scheduling.</p>
      </div>
      <BriefCards items={[{ label: 'Product labels', title: 'Review the source for your product', description: 'Use the catalog and permit information to identify the applicable product and label.', source: sources.licensed }]} />
    </div>
  </>;
}

export function ColdChainPanel({ tools }: { tools: TrackerTools }) {
  const { cold, setCold, temperatureStatus } = tools;
  return <>
    <ViewHeading id="cold-chain" title="Cold Chain">Simulate a temperature reading and check it against a storage range.</ViewHeading>
    <div className="tool-card">
      <h3>Temperature logger simulator</h3>
      <div className="tool-fields">
        <NumberField label="Range minimum (°C)" value={cold.min} min={-30} max={30} step={0.5} onChange={(min) => setCold({ ...cold, min })} />
        <NumberField label="Range maximum (°C)" value={cold.max} min={-30} max={30} step={0.5} onChange={(max) => setCold({ ...cold, max })} />
      </div>
      <label className="form-field range-field"><span>Simulated temperature <strong>{cold.current.toFixed(1)} °C</strong></span>
        <input type="range" min={-30} max={30} step={0.5} value={cold.current} onChange={(event) => setCold({ ...cold, current: Number(event.target.value) })} />
      </label>
      <p className={`readout ${temperatureStatus === 'Within selected range' ? 'in-range' : 'out-of-range'}`} role="status">{temperatureStatus}</p>
      <p className="tool-note">The starting range is an example. Enter the range from the product label for your own check.</p>
    </div>
    <div className="tool-card">
      <h3>Handling checklist</h3>
      <ul className="checklist-copy">{coldChainChecks.map((item) => <li key={item}>{item}</li>)}</ul>
      <ExternalLink source={references.cold} />
    </div>
  </>;
}

export function DiagnosticsPanel() {
  const [method, setMethod] = useState('');
  const visible = diagnosticBriefs.filter((entry) => !method || entry.label.startsWith(method));
  return <>
    <ViewHeading id="diagnostics" title="Diagnostics">Browse commercial tests and university laboratory services.</ViewHeading>
    <label className="form-field inline-filter"><span>Test or service type</span>
      <select value={method} onChange={(event) => setMethod(event.target.value)}>
        <option value="">All types</option>
        <option value="Antibody test">Antibody tests</option>
        <option value="RNA detection">Molecular tests</option>
        <option value="University">Laboratory services</option>
      </select>
    </label>
    <BriefCards items={visible} />
    <p className="tool-note">Commercial listings describe the manufacturer’s stated use. Confirm availability, permit terms and interpretation with the laboratory or supplier.</p>
  </>;
}

export function RegulatoryPanel() {
  return <>
    <ViewHeading id="regulatory" title="Regulatory & Protocols">Follow U.S. regulatory milestones and find the documents behind them.</ViewHeading>
    <div className="feature-stack">
      <BriefCards items={regulatoryMilestones} />
      <div className="tool-card">
        <h3>Permit verification checklist</h3>
        <ol className="checklist-copy">{permitChecklist.map((item) => <li key={item}>{item}</li>)}</ol>
      </div>
      <div className="tool-card">
        <h3>Document library</h3>
        <ul className="source-list">{[references.noticePdf, sources.faq, sources.licensed, sources.boehringer, sources.productSummaries].map((source) =>
          <li key={source.url}><ExternalLink source={source} /></li>)}</ul>
      </div>
      <details className="tool-card extra-evidence">
        <summary>Additional evidence and guidance</summary>
        <BriefCards items={evidence.map((item) => ({ ...item, label: item.kind, source: sources[item.source] }))} />
      </details>
    </div>
  </>;
}

function CalendarPlanner() {
  const [flock, setFlock] = useState('Chickens');
  const [date, setDate] = useState('');
  const [recorded, setRecorded] = useState(false);

  function exportCalendar() {
    const safeDate = date.replaceAll('-', '');
    const timestamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const calendar = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//aMPV Tracker//Calendar//EN', 'BEGIN:VEVENT',
      `UID:${crypto.randomUUID()}@ampv-tracker`, `DTSTAMP:${timestamp}`, `DTSTART;VALUE=DATE:${safeDate}`,
      `SUMMARY:aMPV vaccination appointment - ${flock}`, 'END:VEVENT', 'END:VCALENDAR', '',
    ].join('\r\n');
    saveTextFile(calendar, 'ampv-vaccination-appointment.ics', 'text/calendar;charset=utf-8');
    setRecorded(true);
  }

  return <div className="tool-card">
    <h3>Vaccination calendar</h3>
    <p>Record a date supplied by your poultry veterinarian or existing flock plan.</p>
    <div className="tool-fields">
      <label className="form-field"><span>Flock</span><select value={flock} onChange={(event) => { setFlock(event.target.value); setRecorded(false); }}>
        <option>Chickens</option><option>Turkeys</option>
      </select></label>
      <label className="form-field"><span>Planned date</span><input type="date" value={date} onChange={(event) => { setDate(event.target.value); setRecorded(false); }} /></label>
    </div>
    <button type="button" className="button primary" disabled={!/^\d{4}-\d{2}-\d{2}$/.test(date)} onClick={exportCalendar}>Download calendar event</button>
    {recorded && <p className="tool-note" role="status">Calendar file prepared for {date}.</p>}
  </div>;
}

function SerologyPlot({ title }: { title: string }) {
  const [readings, setReadings] = useState([{ day: '', titer: '' }, { day: '', titer: '' }, { day: '', titer: '' }]);
  const points = readings.flatMap(({ day, titer }, index) => {
    const x = numericField(day, 0, 1000, true);
    const y = numericField(titer, 0, 10_000_000);
    return x !== null && y !== null ? [{ day: x, titer: y, index }] : [];
  }).sort((first, second) => first.day - second.day);
  const high = Math.max(1, ...points.map((point) => point.titer));
  return <div className="tool-card serology">
    <h3>{title}</h3>
    <div className="serology-fields">
      {readings.map((reading, index) => <div key={index}>
        <NumberField label={`Day ${index + 1}`} value={reading.day} max={1000} onChange={(day) => setReadings(readings.map((row, rowIndex) => rowIndex === index ? { ...row, day } : row))} />
        <NumberField label={`Titer ${index + 1}`} value={reading.titer} max={10000000} step={0.01} onChange={(titer) => setReadings(readings.map((row, rowIndex) => rowIndex === index ? { ...row, titer } : row))} />
      </div>)}
    </div>
    {points.length > 0 ? <ol className="serology-bars" aria-label={`${title} titer chart`}>
      {points.map((point) => <li key={point.index}>
        <span>Day {point.day}</span><span className="bar-track" aria-hidden="true"><span style={{ width: `${point.titer / high * 100}%` }} /></span><strong>{formatNumber(point.titer)}</strong>
      </li>)}
    </ol> : <p className="tool-note">Enter a day and measured titer to plot a reading.</p>}
  </div>;
}

export function DiseasePanel() {
  return <>
    <ViewHeading id="disease" title="Disease Intelligence">Review subtype background, record planned appointments and visualize flock serology.</ViewHeading>
    <div className="feature-stack">
      <BriefCards items={subtypeBriefs} />
      <CalendarPlanner />
      <div className="panel-heading"><h3>Serology observations</h3><p>Enter measured titers from a consistent assay. Readings stay in this page.</p></div>
      <div className="evidence-list"><SerologyPlot title="Maternal antibody monitoring" /><SerologyPlot title="Post-vaccination response" /></div>
    </div>
  </>;
}

export function OutbreakPanel({ active }: { active: boolean }) {
  const [filter, setFilter] = useState<TimelineFilter>('all');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showCounts, setShowCounts] = useState(false);
  const [selectedState, setSelectedState] = useState('');
  const titleId = useId();
  const milestones = timeline.filter((entry) => filter === 'all' || entry.era === filter);
  const current = milestones[index];
  const reports = milestones.slice(0, index + 1).flatMap((entry) => entry.states ?? []);
  const stateReports = reports.filter((report) => report.code === selectedState);

  useEffect(() => {
    if (!active || !playing) return;
    const timer = window.setTimeout(() => {
      if (index < milestones.length - 1) setIndex(index + 1);
      else setPlaying(false);
    }, 2100);
    return () => window.clearTimeout(timer);
  }, [active, playing, index, milestones.length]);

  function pickIndex(next: number) {
    setIndex(next);
    setPlaying(false);
    setSelectedState('');
  }

  return <>
    <ViewHeading id="outbreaks" title="Outbreak Locations & Timeline">Explore selected public reports and regulatory events from the historical record.</ViewHeading>
    <div className="tool-card">
      <div className="filter-chips" aria-label="Timeline era">{timelineFilters.map((option) => <button type="button" key={option.id}
        aria-pressed={filter === option.id} onClick={() => { setFilter(option.id); pickIndex(0); }}>{option.label}</button>)}</div>
      <div className="timeline-controls">
        <button type="button" className="button outline" disabled={index === 0} onClick={() => pickIndex(index - 1)}>Previous</button>
        <button type="button" className="button primary" onClick={() => {
          if (!playing && index === milestones.length - 1) pickIndex(0);
          setPlaying(!playing);
        }}>{playing ? 'Pause timeline' : 'Play timeline'}</button>
        <button type="button" className="button outline" disabled={index === milestones.length - 1} onClick={() => pickIndex(index + 1)}>Next</button>
      </div>
      <article className="milestone" aria-live="polite">
        <p className="eyebrow">{current.label} · {index + 1} of {milestones.length}</p>
        <h3>{current.title}</h3>
        <p>{current.description}</p>
        {current.source && <ExternalLink source={current.source} />}
      </article>
      <div className="map-header"><h3 id={titleId}>U.S. state reports</h3>
        <label className="check-row"><input type="checkbox" checked={showCounts} onChange={(event) => setShowCounts(event.target.checked)} /> Show report counts</label>
      </div>
      <div className="state-map" role="group" aria-labelledby={titleId}>{stateTiles.flat().map((code, tile) => {
        if (!code) return <span className="map-space" key={tile} />;
        const matching = reports.filter((report) => report.code === code);
        if (matching.length === 0) return <span className="state-tile" key={code} aria-hidden="true">{code}</span>;
        const { state, type } = matching[matching.length - 1];
        return <button type="button" key={code} className={`state-tile map-${type}`} aria-pressed={selectedState === code}
          aria-label={`${state}, ${matching.length} cited reports`} onClick={() => setSelectedState(code)}>{code}{showCounts && <small>{matching.length}</small>}</button>;
      })}</div>
      <div className="map-legend"><span className="map-A">Subtype A</span><span className="map-B">Subtype B</span><span className="map-C">Subtype C</span></div>
      {stateReports.length > 0 && <div className="state-details" aria-live="polite"><h4>{stateReports[0].state}</h4>
        <ul>{stateReports.map((report) => <li key={`${report.date}-${report.type}`}>{report.date} · Subtype {report.type}</li>)}</ul>
      </div>}
      <p className="tool-note">The map shows selected state-level entries through the current timeline step. Counts refer to cited entries, and reporting coverage varies by state and period.</p>
      <ExternalLink source={references.stateReports} />
    </div>
  </>;
}

export function EconomicPanel({ tools }: { tools: TrackerTools }) {
  const { economic, setEconomic, losses, vaccination, totalLoss, net } = tools;
  const fields = [
    { key: 'birds', label: 'Birds in the flock', max: 10000000, min: 1 },
    { key: 'revenue', label: 'Expected revenue per bird ($)', max: 100000, step: 0.01 },
    { key: 'mortality', label: 'Assumed outbreak mortality (%)', max: 100, step: 0.1 },
    { key: 'production', label: 'Assumed production loss among survivors (%)', max: 100, step: 0.1 },
    { key: 'cost', label: 'Vaccination cost per bird ($)', max: 100000, step: 0.01 },
    { key: 'avoided', label: 'Share of loss assumed avoided (%)', max: 100, step: 0.1 },
  ] as const;
  return <>
    <ViewHeading id="economics" title="Economic Impact">Estimate flock losses and compare them with vaccination costs under your assumptions.</ViewHeading>
    <div className="tool-card">
      <h3>Flock scenario</h3>
      <div className="tool-fields">{fields.map(({ key, ...field }) => <NumberField key={key} {...field}
        value={economic[key]} onChange={(value) => setEconomic({ ...economic, [key]: value })} />)}</div>
      <dl className="metrics economic-metrics" aria-live="polite">
        <Metric label="Mortality loss" value={losses ? formatMoney(losses.mortality) : '—'} />
        <Metric label="Production loss" value={losses ? formatMoney(losses.production) : '—'} />
        <Metric label="Total direct loss" value={totalLoss === null ? '—' : formatMoney(totalLoss)} />
        <Metric label="Vaccination cost" value={vaccination === null ? '—' : formatMoney(vaccination)} />
        <Metric label="Net estimated savings" value={net === null ? '—' : formatMoney(net)} />
      </dl>
      <p className="tool-note">Production losses apply to surviving birds. Net savings use your assumed share of losses avoided, minus vaccination costs.</p>
      <ExternalLink source={references.economics} />
    </div>
  </>;
}

export function BiosecurityPanel({ tools }: { tools: TrackerTools }) {
  const { confirmed, toggleCheck, openChecks } = tools;
  return <>
    <ViewHeading id="biosecurity" title="Biosecurity Risk">Review five farm barriers and record the checks you have confirmed.</ViewHeading>
    <div className="tool-card">
      <h3>Farm barrier audit</h3>
      <div className="audit-list">{biosecurityChecks.map((check, index) => <label className="check-row" key={check}>
        <input type="checkbox" checked={confirmed.includes(index)} onChange={() => toggleCheck(index)} /> {check}
      </label>)}</div>
      <dl className="metrics" aria-live="polite">
        <Metric label="Confirmed checks" value={`${confirmed.length} of ${biosecurityChecks.length}`} />
        <Metric label="Checks to review" value={String(openChecks)} />
      </dl>
      <p className="tool-note">This checklist counts barriers reviewed. A farm-specific assessment can help prioritize improvements.</p>
      <ExternalLink source={references.biosecurity} />
    </div>
  </>;
}
