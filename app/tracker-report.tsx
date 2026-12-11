'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { statusLabels, type VaccineRecord } from './data';
import { biosecurityChecks, timeline } from './dashboard-data';
import { formatMoney, formatNumber, type TrackerTools } from './tracker-tools';

const sections = [
  { id: 'vaccines', label: 'Vaccines & Matrix' },
  { id: 'dosing', label: 'Dosing Calculator' },
  { id: 'economics', label: 'Economic Impact' },
  { id: 'biosecurity', label: 'Biosecurity Risk' },
  { id: 'cold-chain', label: 'Cold Chain' },
  { id: 'regulatory', label: 'Regulatory & Outbreak Timeline' },
] as const;
type SectionId = (typeof sections)[number]['id'];

export function TrackerReport({ records, tools }: { records: VaccineRecord[]; tools: TrackerTools }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [portal, setPortal] = useState<HTMLElement>();
  const [selected, setSelected] = useState<SectionId[]>(sections.map((section) => section.id));
  const [title, setTitle] = useState('aMPV Tracker Report');
  const [preparedBy, setPreparedBy] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => setPortal(document.body), []);

  return <>
    <button type="button" className="button outline" onClick={() => dialog.current?.showModal()}>Export PDF</button>
    {portal && createPortal(<dialog ref={dialog} className="report-dialog" aria-labelledby="report-dialog-title">
      <div className="dialog-head report-dialog-head">
        <h2 id="report-dialog-title">Export PDF report</h2>
        <form method="dialog"><button className="icon-button" aria-label="Close report">×</button></form>
      </div>
      <div className="report-controls">
        <div className="tool-fields">
          <label className="form-field"><span>Report title</span><input value={title} maxLength={100} onChange={(event) => setTitle(event.target.value)} /></label>
          <label className="form-field"><span>Prepared by (optional)</span><input value={preparedBy} maxLength={120} onChange={(event) => setPreparedBy(event.target.value)} /></label>
        </div>
        <label className="form-field"><span>Notes (optional)</span><textarea value={notes} maxLength={1500} rows={2} onChange={(event) => setNotes(event.target.value)} /></label>
        <fieldset>
          <legend>Sections to include</legend>
          <div className="report-options">{sections.map((section) => <label className="check-row" key={section.id}>
            <input type="checkbox" checked={selected.includes(section.id)} onChange={() => setSelected((previous) =>
              previous.includes(section.id) ? previous.filter((id) => id !== section.id) : [...previous, section.id])} /> {section.label}
          </label>)}</div>
        </fieldset>
        <button type="button" className="button primary" disabled={selected.length === 0} onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      <article className="report-preview" aria-label="Report preview">
        <h2>{title.trim() || 'aMPV Tracker Report'}</h2>
        {preparedBy.trim() && <p>{preparedBy}</p>}
        {notes.trim() && <p className="report-notes">{notes}</p>}
        {selected.includes('vaccines') && <section><h3>Vaccines &amp; Matrix</h3>
          <table><thead><tr><th>Product</th><th>Subtype</th><th>Formulation</th><th>U.S. status</th></tr></thead>
            <tbody>{records.map((record) => <tr key={record.id}><th scope="row">{record.name}</th><td>{record.subtype}</td><td>{record.formulation}</td><td>{statusLabels[record.status]}</td></tr>)}</tbody>
          </table>
          {records.length === 0 && <p>No catalog records match the current filters.</p>}
        </section>}
        {selected.includes('dosing') && <section><h3>Dosing Calculator</h3><p>{tools.vials === null || tools.doses === null
          ? 'Enter your flock and label inputs in the calculator to include a vial estimate.'
          : `${tools.dosingIsExample ? 'Example inputs · ' : ''}${formatNumber(tools.doses)} planned doses · ${formatNumber(tools.vials)} whole vials`}</p></section>}
        {selected.includes('economics') && <section><h3>Economic Impact</h3><p>{tools.totalLoss === null
          ? 'Complete the flock scenario inputs to include an estimate.'
          : `${tools.economicIsExample ? 'Example inputs · ' : ''}Estimated direct loss ${formatMoney(tools.totalLoss)}${tools.net === null ? '' : ` · Estimated net savings ${formatMoney(tools.net)}`}`}</p></section>}
        {selected.includes('biosecurity') && <section><h3>Biosecurity Risk</h3>
          <ul>{biosecurityChecks.map((check, index) => <li key={check}>{check} · {tools.confirmed.includes(index) ? 'Confirmed' : 'To review'}</li>)}</ul>
        </section>}
        {selected.includes('cold-chain') && <section><h3>Cold Chain</h3><p>Simulated reading {tools.cold.current.toFixed(1)} °C · {tools.temperatureStatus}</p></section>}
        {selected.includes('regulatory') && <section><h3>Regulatory &amp; Outbreak Timeline</h3><ul>{timeline.map((entry) =>
          <li key={entry.title}>{entry.label} · {entry.source ? <a href={entry.source.url}>{entry.title}</a> : entry.title}</li>)}</ul></section>}
      </article>
    </dialog>, portal)}
  </>;
}
