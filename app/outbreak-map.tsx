'use client';

import { stateTiles, type StateReport } from './dashboard-data';

export function OutbreakMap({ reports, selectedState, onSelect, showCounts = false }: {
  reports: StateReport[];
  selectedState: string;
  onSelect: (state: string) => void;
  showCounts?: boolean;
}) {
  const stateReports = reports.filter((report) => report.code === selectedState);

  return <>
    <div className="state-map" role="group" aria-label="U.S. state report map">
      {stateTiles.flat().map((code, tile) => {
        if (!code) return <span key={tile} aria-hidden="true" />;
        const matching = reports.filter((report) => report.code === code);
        if (matching.length === 0) return <span className="state-tile" key={code} aria-hidden="true">{code}</span>;
        const { state, type } = matching[matching.length - 1];

        return <button type="button" key={code} className={`state-tile map-${type}`}
          aria-pressed={selectedState === code}
          aria-label={`${state}, ${matching.length === 1 ? '1 cited report' : `${matching.length} cited reports`}`}
          onClick={() => onSelect(code)}>
          {code}{showCounts && <small>{matching.length}</small>}
        </button>;
      })}
    </div>
    <ul className="map-legend" aria-label="Subtype legend">
      <li className="map-A">Subtype A</li>
      <li className="map-B">Subtype B</li>
      <li className="map-C">Subtype C</li>
    </ul>
    {stateReports.length > 0 && <div className="state-details" aria-live="polite">
      <h4>{stateReports[0].state}</h4>
      <ul>{stateReports.map((report) => <li key={`${report.date}-${report.type}`}>{report.date} · Subtype {report.type}</li>)}</ul>
    </div>}
  </>;
}
