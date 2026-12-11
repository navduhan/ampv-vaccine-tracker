'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import {
  evidence, records, sources, statusLabels,
  type SourceId, type VaccineRecord,
} from './data';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const tabs = [
  { id: 'catalog', label: 'Catalog' },
  { id: 'compare', label: 'Compare' },
  { id: 'evidence', label: 'Evidence & guidance' },
] as const;
type View = (typeof tabs)[number]['id'];
const selectionLimit = 4;
const options = { query: '', subtype: '', species: '', status: '' };

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function currentView(): View {
  const hash = window.location.hash.slice(1);
  return tabs.find((tab) => tab.id === hash)?.id ?? 'catalog';
}

function focusSection(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById(event.currentTarget.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  target.focus({ preventScroll: true });
  target.scrollIntoView();
}

function speciesLabel(record: VaccineRecord) {
  return record.species.join(', ') || 'Unspecified';
}

function SourceLink({ id, label }: { id: SourceId; label?: string }) {
  const source = sources[id];
  return <a href={source.url} target="_blank" rel="noopener noreferrer">
    {label || source.title} <span aria-hidden="true">↗</span>
  </a>;
}

function StatusBadge({ record }: { record: VaccineRecord }) {
  return <span className={`badge status status-${record.status}`}>{statusLabels[record.status]}</span>;
}

function SubtypeBadge({ record }: { record: VaccineRecord }) {
  return <span className={`badge subtype subtype-${record.subtype}`}>
    {record.subtype === 'Unspecified' ? 'Unspecified' : `Subtype ${record.subtype}`}
  </span>;
}

function downloadCsv(visibleRecords: VaccineRecord[]) {
  const rows = [
    ['Vaccine', 'Manufacturer or catalog identifier', 'Subtype', 'Species in cited source', 'Formulation', 'U.S. status', 'Reference date', 'Record notes', 'Source URLs'],
    ...visibleRecords.map((record) => [
      record.name, record.manufacturer, record.subtype, speciesLabel(record),
      record.formulation, statusLabels[record.status], record.referenceDate, record.note,
      record.sources.map((id) => sources[id].url).join(' | '),
    ]),
  ];
  const csv = rows.map((row) => row.map((field) => `"${field.replaceAll('"', '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv, '\r\n'], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ampv-vaccine-records.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Comparison({ selected }: { selected: VaccineRecord[] }) {
  if (selected.length < 2) {
    return <div className="empty">
      <h3>{selected.length === 1 ? 'Select one more record' : 'Select records to compare'}</h3>
      <p>Choose two to four records from the catalog to see them side by side.</p>
      <a href="#catalog" className="button outline">Browse catalog <span aria-hidden="true">→</span></a>
    </div>;
  }

  const fields = [
    { label: 'Manufacturer or listing', value: (record: VaccineRecord) => record.manufacturer },
    { label: 'Vaccine subtype', value: (record: VaccineRecord) => <SubtypeBadge record={record} /> },
    { label: 'Species in cited source', value: speciesLabel },
    { label: 'Formulation', value: (record: VaccineRecord) => record.formulation },
    { label: 'U.S. status', value: (record: VaccineRecord) => <StatusBadge record={record} /> },
    { label: 'Reference date', value: (record: VaccineRecord) => record.referenceDate },
    { label: 'Record notes', value: (record: VaccineRecord) => record.note },
    { label: 'Sources', value: (record: VaccineRecord) => record.sources.map((id) => <p key={id}><SourceLink id={id} /></p>) },
  ];

  return <div className="table-wrap" role="region" aria-label="Side-by-side vaccine comparison" tabIndex={0}>
    <table className="compare-table">
      <caption className="sr-only">Side-by-side comparison of selected vaccine records</caption>
      <thead><tr><th scope="col">Characteristic</th>
        {selected.map((record) => <th key={record.id} scope="col">{record.name}</th>)}
      </tr></thead>
      <tbody>{fields.map((field) => <tr key={field.label}>
        <th scope="row">{field.label}</th>
        {selected.map((record) => <td key={record.id}>{field.value(record)}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function Home() {
  const view = useSyncExternalStore(subscribeToHash, currentView, () => 'catalog' as const);
  const [filters, setFilters] = useState(options);
  const [selection, setSelection] = useState<string[]>([]);
  const [detail, setDetail] = useState<VaccineRecord>();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (window.location.hash === `#${view}`) {
      const heading = document.getElementById(`${view}-heading`);
      heading?.focus({ preventScroll: true });
      document.getElementById(view)?.scrollIntoView();
    }
  }, [view]);

  useEffect(() => {
    if (detail && !dialog.current?.open) dialog.current?.showModal();
  }, [detail]);

  const searchTerms = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visibleRecords = records.filter((record) => {
    const searchable = [record.name, record.manufacturer, record.formulation, statusLabels[record.status]].join(' ').toLowerCase();
    return searchTerms.every((term) => searchable.includes(term)) &&
      (!filters.subtype || record.subtype === filters.subtype) &&
      (!filters.species || speciesLabel(record).includes(filters.species)) &&
      (!filters.status || record.status === filters.status);
  });
  const selectedRecords = records.filter((record) => selection.includes(record.id));
  const filterActive = Object.values(filters).some(Boolean);

  function toggleSelection(id: string) {
    setSelection((previous) => {
      if (previous.includes(id)) return previous.filter((selected) => selected !== id);
      return previous.length < selectionLimit ? [...previous, id] : previous;
    });
  }

  return (
    <>
      <a className="skip" href="#main" onClick={focusSection}>Skip to content</a>
      <header className="topbar">
        <div className="shell topbar-inner">
          <a className="brand" href="#">
            <Image src={`${basePath}/assets/favicon.svg`} alt="" width={34} height={34} />
            <span>aMPV <strong>Tracker</strong></span>
          </a>
          <a className="top-source" href="#sources" onClick={focusSection}>Sources <span aria-hidden="true">↘</span></a>
        </div>
      </header>

      <main className="shell dashboard" id="main" tabIndex={-1}>
        <nav className="dashboard-nav" aria-label="Main navigation">
          {tabs.map((tab) => <a key={tab.id} href={`#${tab.id}`} aria-current={view === tab.id ? 'page' : undefined}>
            {tab.label}{tab.id === 'compare' && selection.length > 0 && <span className="nav-count">{selection.length}</span>}
          </a>)}
        </nav>

        <section className="hero" aria-labelledby="page-title">
          <Image className="hero-image" src={`${basePath}/assets/poultry.webp`} width={1320} height={880} alt="" fetchPriority="high" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Avian metapneumovirus <span></span> U.S. poultry</p>
            <h1 id="page-title">aMPV Vaccine<br />Tracker</h1>
            <p className="hero-description">Explore reported vaccine imports, licensed products and experimental pathways for avian metapneumovirus.</p>
            <p className="review-date">Sources checked <time dateTime="2026-12-11">December 11, 2026</time></p>
          </div>
        </section>

        <div className="workspace">
          <div>
            <section id="catalog" aria-labelledby="catalog-heading" hidden={view !== 'catalog'}>
              <div className="section-header">
                <div>
                  <h2 id="catalog-heading" tabIndex={-1}>Vaccine catalog</h2>
                  <p>Filter the records and select up to four to compare.</p>
                </div>
                <button className="button outline" type="button" disabled={!visibleRecords.length} onClick={() => downloadCsv(visibleRecords)}>
                  Download CSV <span aria-hidden="true">↓</span>
                </button>
              </div>

              <div className="catalog-panel">
                <form className="filters" role="search" aria-label="Filter vaccine records" onSubmit={(event) => event.preventDefault()}>
                  <label className="search-label"><span>Search</span>
                    <span className="search-box">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
                      <input type="search" autoComplete="off" placeholder="Name, manufacturer, code…" value={filters.query}
                        onChange={(event) => setFilters({ ...filters, query: event.target.value })} />
                    </span>
                  </label>
                  <label><span>Subtype</span>
                    <select value={filters.subtype} onChange={(event) => setFilters({ ...filters, subtype: event.target.value })}>
                      <option value="">All subtypes</option><option value="A">Subtype A</option><option value="B">Subtype B</option><option>Unspecified</option>
                    </select>
                  </label>
                  <label><span>Species</span>
                    <select value={filters.species} onChange={(event) => setFilters({ ...filters, species: event.target.value })}>
                      <option value="">All species</option><option>Chickens</option><option>Turkeys</option><option>Unspecified</option>
                    </select>
                  </label>
                  <label><span>U.S. status</span>
                    <select value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
                      <option value="">All statuses</option><option value="import">Reported import</option><option value="licensed">USDA catalog</option><option value="experimental">Experimental</option>
                    </select>
                  </label>
                </form>

                <div className="results-bar">
                  <div>
                    <p role="status">{visibleRecords.length} of {records.length} records</p>
                    {filterActive && <button type="button" className="text-button" onClick={() => setFilters(options)}>Clear filters</button>}
                  </div>
                  <div className="compare-controls">
                    <p role="status">{selection.length} of {selectionLimit} selected</p>
                    {selection.length > 0 && <button className="text-button" type="button" onClick={() => setSelection([])}>Clear selection</button>}
                    <button className="button primary" type="button" onClick={() => { window.location.hash = 'compare'; }} disabled={selection.length < 2}>
                      Compare selected <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>

                {visibleRecords.length ? <div className="table-wrap">
                  <table className="catalog-table">
                    <caption className="sr-only">Vaccine records and U.S. regulatory status</caption>
                    <thead><tr>
                      <th scope="col"><span className="sr-only">Select</span></th><th scope="col">Vaccine</th><th scope="col">Subtype</th><th scope="col">Species</th><th scope="col">U.S. status</th><th scope="col"><span className="sr-only">Details</span></th>
                    </tr></thead>
                    <tbody>{visibleRecords.map((record) => {
                      const checked = selection.includes(record.id);
                      return <tr key={record.id} className={checked ? 'is-selected' : undefined}>
                        <td><input type="checkbox" aria-label={`Select ${record.name}`} checked={checked} disabled={!checked && selection.length === selectionLimit}
                          onChange={() => toggleSelection(record.id)} /></td>
                        <th scope="row"><span className="record-name">{record.name}</span><span className="record-maker">{record.manufacturer}</span></th>
                        <td><SubtypeBadge record={record} /></td>
                        <td>{speciesLabel(record)}</td>
                        <td><StatusBadge record={record} /></td>
                        <td><button className="icon-button" type="button" aria-label={`View ${record.name} details`} onClick={() => setDetail(record)}><span aria-hidden="true">›</span></button></td>
                      </tr>;
                    })}</tbody>
                  </table>
                </div> : <div className="empty"><h3>No matching records</h3><p>Try a different search or clear the filters.</p></div>}

              </div>
            </section>

            <section id="compare" aria-labelledby="compare-heading" hidden={view !== 'compare'}>
              <div className="section-header">
                <div><h2 id="compare-heading" tabIndex={-1}>Compare vaccines</h2><p>Review product characteristics and the sources behind each record.</p></div>
                <a className="button outline" href="#catalog">Edit selection</a>
              </div>
              <div className="catalog-panel"><Comparison selected={selectedRecords} /></div>
            </section>

            <section id="evidence" aria-labelledby="evidence-heading" hidden={view !== 'evidence'}>
              <div className="section-header">
                <div><h2 id="evidence-heading" tabIndex={-1}>Evidence &amp; guidance</h2><p>Research and official resources for interpreting the catalog.</p></div>
              </div>
              <div className="evidence-list">{evidence.map((entry) => <article className="evidence-card" key={entry.source}>
                <p className="eyebrow">{entry.kind}</p><h3>{entry.title}</h3><p>{entry.description}</p>
                <SourceLink id={entry.source} />
              </article>)}</div>
            </section>
          </div>

          <aside aria-label="Catalog context" className="sidebar">
            <section className="side-card status-card">
              <p className="eyebrow">U.S. regulatory guidance</p>
              <h2>CVB Notice 24-10</h2>
              <p>USDA guidance for veterinary vaccines and diagnostic products targeting aMPV.</p>
              <SourceLink id="notice" label="Read the USDA notice" />
            </section>
            <section className="side-card" id="sources" tabIndex={-1}>
              <h2>Source library</h2>
              <ul>{(['licensed', 'faq', 'usStudy', 'review'] as const).map((id) => <li key={id}><SourceLink id={id} /></li>)}</ul>
            </section>
            <p className="sidebar-note">Species tags reflect the cited source. Check current permit terms and labeling with the supplier or USDA CVB before use.</p>
          </aside>
        </div>
      </main>

      <footer className="shell footer">
        <p>aMPV Vaccine Tracker <span>·</span> Independent public-source reference</p>
        <a href="https://github.com/navduhan/ampv-vaccine-tracker">Project on GitHub <span aria-hidden="true">↗</span></a>
      </footer>

      <dialog ref={dialog} aria-labelledby="record-title" onClose={() => setDetail(undefined)}>
        {detail && <>
          <div className="dialog-head">
            <div><p className="eyebrow">Vaccine record</p><h2 id="record-title">{detail.name}</h2></div>
            <form method="dialog"><button type="submit" className="icon-button" aria-label="Close record">×</button></form>
          </div>
          <dl className="record-facts">
            <div><dt>Manufacturer or listing</dt><dd>{detail.manufacturer}</dd></div>
            <div><dt>U.S. status</dt><dd><StatusBadge record={detail} /></dd></div>
            <div><dt>Subtype</dt><dd><SubtypeBadge record={detail} /></dd></div>
            <div><dt>Species in cited source</dt><dd>{speciesLabel(detail)}</dd></div>
            <div><dt>Formulation</dt><dd>{detail.formulation}</dd></div>
            <div><dt>Reference date</dt><dd>{detail.referenceDate}</dd></div>
          </dl>
          <p className="record-note">{detail.note}</p>
          <h3>Sources</h3>
          <ul className="source-list">{detail.sources.map((id) => <li key={id}><SourceLink id={id} /></li>)}</ul>
        </>}
      </dialog>

      <noscript><p className="shell noscript">Turn on JavaScript to search and compare the vaccine records.</p></noscript>
    </>
  );
}
