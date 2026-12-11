'use client';

import { useState } from 'react';
import { sources } from './data';
import { references, timeline } from './dashboard-data';
import { OutbreakMap } from './outbreak-map';
import { ExternalLink } from './tracker-panels';
import { SubtypeExplorer, VirusExplorer } from './virus-explorer';

const historical = timeline.filter((event) => event.era === 'history').flatMap((event) => event.states ?? []);
const emergence = timeline.filter((event) => event.era === 'emergence').flatMap((event) => event.states ?? []);

function HistoricalOverview() {
  const [period, setPeriod] = useState<'emergence' | 'history'>('emergence');
  const [selectedState, setSelectedState] = useState('');
  const reports = period === 'history' ? historical : emergence;

  function changePeriod(next: typeof period) {
    setPeriod(next);
    setSelectedState('');
  }

  return <section className="home-panel outbreak-overview" aria-labelledby="home-outbreak-heading">
    <div className="home-panel-header">
      <div><h2 id="home-outbreak-heading">U.S. outbreak history</h2>
        <p>Explore selected published state reports. APHIS notes that reporting is voluntary.</p></div>
      <a className="button outline" href="#outbreaks">Open full timeline <span aria-hidden="true">→</span></a>
    </div>
    <div className="home-map-layout">
      <div>
        <div className="filter-chips" role="group" aria-label="Map report period">
          <button type="button" aria-pressed={period === 'emergence'} onClick={() => changePeriod('emergence')}>2023–2024 reports</button>
          <button type="button" aria-pressed={period === 'history'} onClick={() => changePeriod('history')}>Historical subtype C</button>
        </div>
        <OutbreakMap reports={reports} selectedState={selectedState} onSelect={setSelectedState} />
      </div>
      <div className="outbreak-summary">
        <h3>What the reports show</h3>
        <p>Subtype C has a documented history in U.S. turkeys. Published reports identified subtype A in California and subtype B in eastern states during the 2023–2024 outbreak.</p>
        <ul className="source-list">
          <li><ExternalLink source={sources.selimStudy} /></li>
          <li><ExternalLink source={references.stateReports} /></li>
          <li><ExternalLink source={sources.faq} /></li>
        </ul>
      </div>
    </div>
  </section>;
}

export function TrackerHome({ hidden }: { hidden: boolean }) {
  return <section id="home" aria-labelledby="home-heading" hidden={hidden}>
    <div className="home-intro">
      <div>
        <h1 id="home-heading" tabIndex={-1}>aMPV Vaccine Tracker</h1>
        <p>Avian metapneumovirus (aMPV) causes respiratory disease in poultry. It can also affect egg production and contribute to losses in chicken and turkey flocks.</p>
        <ExternalLink source={sources.duhanStudy} />
      </div>
      <a href="#catalog" className="button primary">Explore vaccines <span aria-hidden="true">→</span></a>
    </div>
    <div className="home-sections">
      <VirusExplorer />
      <SubtypeExplorer />
      <HistoricalOverview />
      <p className="home-checked">Sources checked <time dateTime="2026-12-11">December 11, 2026</time></p>
    </div>
  </section>;
}
