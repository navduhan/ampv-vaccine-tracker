'use client';

import { useState } from 'react';
import { sources } from './data';
import { ViewHeading } from './tracker-panels';

const publications = [
  {
    year: '2026', authors: 'Naveen Duhan, Mohamed H. Selim, Parfait Kada, et al.', journal: 'Frontiers in Cellular and Infection Microbiology',
    title: 'Genomic characterization of avian metapneumovirus subtypes A and B in United States poultry by targeted amplicon sequencing',
    summary: 'Reports aMPV surveillance of poultry samples from nine U.S. states from 2024 to early 2026. Naveen Duhan is first and co-corresponding author.',
    url: sources.duhanStudy.url,
  },
  {
    year: '2026', authors: 'Mohamed Selim, Sumit Jangra, Muhammad Luqman, Travis Clement, Naveen Duhan, et al.', journal: 'Avian Diseases',
    title: 'Tracking the Virus Spread and Evolution of Emerging Avian Metapneumovirus Subtypes A and B in U.S. Poultry',
    summary: 'Examines aMPV detections in diagnostic submissions from turkey and chicken farms in 17 states.',
    url: sources.selimStudy.url,
  },
  {
    year: '2026', authors: 'Mohamed Selim, Sumit Jangra, Muhammad Luqman, Naveen Duhan, et al.', journal: 'Avian Diseases',
    title: 'Isolation and Molecular Characterization of Avian Metapneumovirus Subgroup B Virus Isolated from a Chicken Farm in the United States',
    summary: 'Documents and characterizes a subtype B virus detected on a U.S. chicken farm.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41739612/',
  },
  {
    year: '2024', authors: 'Muhammad Luqman, Naveen Duhan, Gun Temeeyasen, et al.', journal: 'Viruses',
    title: 'Geographical Expansion of Avian Metapneumovirus Subtype B: First Detection and Molecular Characterization of Avian Metapneumovirus Subtype B in US Poultry',
    summary: 'Reports early detection of subtype B in U.S. poultry during the 2024 outbreak.',
    url: 'https://doi.org/10.3390/v16040508',
  },
];

const years = [...new Set(publications.map((paper) => paper.year))];

export function TrackerPublications() {
  const [year, setYear] = useState('');
  const visible = publications.filter((paper) => !year || year === paper.year);
  return <>
    <ViewHeading id="publications" title="U.S. Outbreak Publications">Research by Naveen Duhan and collaborators on aMPV in U.S. poultry.</ViewHeading>
    <label className="form-field inline-filter"><span>Publication year</span>
      <select value={year} onChange={(event) => setYear(event.target.value)}>
        <option value="">All years</option>
        {years.map((item) => <option key={item}>{item}</option>)}
      </select>
    </label>
    <div className="publication-list">{visible.map((paper) => <article className="evidence-card publication-card" key={paper.url}>
      <p className="publication-metadata">{paper.journal} · {paper.year}</p>
      <h2><a href={paper.url} target="_blank" rel="noopener noreferrer">{paper.title} <span aria-hidden="true">↗</span></a></h2>
      <p className="publication-authors">{paper.authors}</p>
      <p>{paper.summary}</p>
    </article>)}</div>
  </>;
}
