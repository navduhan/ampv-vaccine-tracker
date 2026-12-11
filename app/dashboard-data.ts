import { sources } from './data';

export const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'catalog', label: 'Vaccines & Matrix' },
  { id: 'compare', label: 'Compare Efficacy' },
  { id: 'dosing', label: 'Dosing Calculator' },
  { id: 'cold-chain', label: 'Cold Chain' },
  { id: 'diagnostics', label: 'Diagnostics' },
  { id: 'regulatory', label: 'Regulatory & Protocols' },
  { id: 'disease', label: 'Disease Intelligence' },
  { id: 'outbreaks', label: 'Outbreak Locations & Timeline' },
  { id: 'publications', label: 'U.S. Outbreak Publications' },
  { id: 'economics', label: 'Economic Impact' },
  { id: 'biosecurity', label: 'Biosecurity Risk' },
] as const;

export type View = (typeof tabs)[number]['id'];
export type Reference = { title: string; url: string };
export type Brief = { label: string; title: string; description: string; source?: Reference };

export const references = {
  cold: {
    title: 'Iowa State CFSPH cold chain guidance',
    url: 'https://www.cfsph.iastate.edu/Emergency-Response/Just-in-Time/Vaccine-Cold-Chain-KeyPoints.pdf',
  },
  biosecurity: {
    title: 'USDA Defend the Flock',
    url: 'https://www.aphis.usda.gov/livestock-poultry-disease/avian/defend-the-flock/biosecurity-basics',
  },
  economics: {
    title: 'Texas A&M AgriLife economic impact review',
    url: 'https://mytexas.ag.tamu.edu/publications/avian-metapneumovirus-ampv-economic-impact-on-the-global-poultry-industry/',
  },
  stateReports: {
    title: '2026 Viruses review, Table 2',
    url: 'https://www.mdpi.com/1999-4915/18/7/781',
  },
  noticePdf: {
    title: 'Read CVB Notice 24-10 (PDF)',
    url: 'https://www.aphis.usda.gov/sites/default/files/notice24-10.pdf',
  },
  antibodies: {
    title: 'Broiler study on maternally derived antibodies',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41739616/',
  },
};

export const efficacyBriefs: Brief[] = [
  { label: 'Vaccine formulation', title: 'Modified-live vaccines', description: 'The import record identifies five modified-live products. Clinical outcomes depend on the bird population, product, and study endpoints.', source: sources.usStudy },
  { label: 'Vaccine formulation', title: 'Inactivated vaccines', description: 'The import record identifies two inactivated products. APHIS also describes an experimental autogenous pathway for inactivated vaccines.', source: sources.faq },
  { label: 'Clinical factor', title: 'Administration route', description: 'A field comparison measured responses after different routes in commercial broilers. Interpret results in the context of the product and flock studied.', source: { title: 'Ganapathy et al., field comparison', url: 'https://pubmed.ncbi.nlm.nih.gov/20392431/' } },
  { label: 'Clinical factor', title: 'Cross-protection', description: 'A controlled study evaluated a subtype B vaccine against subtype A and B challenge in commercial broilers.', source: sources.broilerStudy },
  { label: 'Clinical factor', title: 'Age and maternal antibodies', description: 'Maternally derived antibodies affect how flock serology and vaccine responses are interpreted. Look for the age and prior antibody status of birds in each study.', source: references.antibodies },
  { label: 'Clinical factor', title: 'Vaccine interactions', description: 'Consult product labels and a poultry veterinarian when planning alongside other respiratory vaccines.', source: sources.productSummaries },
];

export const diagnosticBriefs: Brief[] = [
  { label: 'Antibody test · ELISA', title: 'IDEXX APV Ab Test', description: 'Manufacturer-listed serology assay for antibodies to avian pneumovirus. IDEXX lists distribution outside the U.S.', source: { title: 'IDEXX product page', url: 'https://www.idexx.com/en/livestock/livestock-tests/poultry-tests/idexx-apv-ab-test/' } },
  { label: 'RNA detection · RT-qPCR', title: 'VetMAX Avian Metapneumovirus Kit', description: 'Commercial molecular diagnostic kit listed in the manufacturer’s animal health catalog.', source: { title: 'Thermo Fisher product catalog', url: 'https://documents.thermofisher.com/TFS-Assets/GSD/brochures/animal-health-product-catalog-2026.pdf#page=10' } },
  { label: 'Antibody test · ELISA', title: 'ID Screen Avian Metapneumovirus Indirect', description: 'Manufacturer-listed indirect ELISA for chicken and turkey serum.', source: { title: 'Innovative Diagnostics product page', url: 'https://www.innovative-diagnostics.com/produit/id-screen-avian-metapneumovirus-indirect/' } },
  { label: 'Antibody test · ELISA', title: 'BioChek ART ELISA', description: 'Manufacturer-listed serology assay for chickens and turkeys.', source: { title: 'BioChek product page', url: 'https://www.biochek.com/products/avian-rhinotracheitis/' } },
  { label: 'University diagnostic lab', title: 'PDRC Diagnostic Services', description: 'University of Georgia laboratory resources for aMPV testing and flock-level interpretation.', source: sources.lab },
];

export const regulatoryMilestones: Brief[] = [
  { label: 'June 2024', title: 'CVB Notice 24-10', description: 'USDA issued guidance on veterinary vaccines and diagnostic products targeting aMPV.', source: references.noticePdf },
  { label: 'January 28, 2025', title: 'Emergency import announcement', description: 'Boehringer Ingelheim announced authorization to import NEMOVAC and AVIFFA RTI for specified U.S. poultry uses.', source: sources.boehringer },
  { label: 'January 13, 2026', title: 'APHIS questions and answers updated', description: 'APHIS summarizes permits, experimental autogenous products and diagnostic kit importation.', source: sources.faq },
];

export const permitChecklist = [
  'Identify the product, intended species and purpose.',
  'Check the APHIS licensed product catalog and current CVB guidance.',
  'Confirm the permit scope, current label and product availability with the supplier and USDA CVB.',
  'Keep the permit or license information and approved label with your records.',
];

export const subtypeBriefs: Brief[] = [
  { label: 'Subtype A', title: 'Recent U.S. poultry detections', description: 'California reports in late 2023 were among the first published detections of subtype A in U.S. poultry.', source: sources.usStudy },
  { label: 'Subtype B', title: 'Eastern U.S. reports', description: 'Reports from North Carolina and Virginia date to late 2023 and early 2024. Subsequent studies documented broader circulation.', source: sources.usStudy },
  { label: 'Subtype C', title: 'Historical U.S. circulation', description: 'Subtype C has a longer documented history in U.S. turkeys, including historical reports from Colorado and Minnesota.', source: references.stateReports },
];

export const biosecurityChecks = [
  'Perimeter fencing and controlled entry',
  'Vehicle and equipment cleaning',
  'Sanitation zones and line of separation',
  'Employee and visitor protective clothing',
  'Pest and wild bird exclusion',
];

export const coldChainChecks = [
  'Use the storage range on the current product label.',
  'Monitor and document storage temperature with a suitable logger.',
  'Set aside stock after an excursion and request an assessment from the supplier or veterinarian.',
  'Keep storage and transport records with the product lot details.',
];

export const timelineFilters = [
  { id: 'all', label: 'All dates' },
  { id: 'history', label: 'Historical' },
  { id: 'emergence', label: '2023–2024 emergence' },
  { id: 'response', label: '2025–2026 response' },
] as const;
export type TimelineFilter = (typeof timelineFilters)[number]['id'];

export type StateReport = { code: string; state: string; type: 'A' | 'B' | 'C'; date: string };
type Milestone = Brief & { id: string; era: Exclude<TimelineFilter, 'all'>; states?: StateReport[] };

export const timeline: Milestone[] = [
  { id: 'first', era: 'history', label: '1978', title: 'First published identification in South Africa', description: 'aMPV was first reported in South African turkeys.', source: sources.usStudy },
  { id: 'baseline', era: 'history', label: '1996–2007', title: 'Historical U.S. subtype C reports', description: 'Selected published subtype C reports from U.S. turkey-producing states.', source: references.stateReports, states: [
    { code: 'CO', state: 'Colorado', type: 'C', date: '1996–1997' },
    { code: 'MN', state: 'Minnesota', type: 'C', date: '1997' },
    { code: 'WI', state: 'Wisconsin', type: 'C', date: '1997–2007' },
    { code: 'IN', state: 'Indiana', type: 'C', date: '1997–2007' },
  ] },
  { id: 'late-2023', era: 'emergence', label: 'December 2023', title: 'Subtype A and B detections reported', description: 'Reports identified subtype A in California and subtype B in North Carolina.', source: references.stateReports, states: [
    { code: 'CA', state: 'California', type: 'A', date: 'December 2023' },
    { code: 'NC', state: 'North Carolina', type: 'B', date: 'December 2023' },
  ] },
  { id: 'early-2024', era: 'emergence', label: '2023–February 2024', title: 'Additional state-level reports', description: 'Selected reports across multiple states, including a separate subtype C report from Indiana.', source: references.stateReports, states: [
    { code: 'IN', state: 'Indiana', type: 'C', date: '2023–2024' },
    { code: 'VA', state: 'Virginia', type: 'B', date: 'January 2024' },
    { code: 'SC', state: 'South Carolina', type: 'B', date: 'January 2024' },
    { code: 'WV', state: 'West Virginia', type: 'B', date: 'February 2024' },
    { code: 'PA', state: 'Pennsylvania', type: 'B', date: 'February 2024' },
    { code: 'DE', state: 'Delaware', type: 'B', date: 'February 2024' },
    { code: 'GA', state: 'Georgia', type: 'B', date: 'February 2024' },
    { code: 'MI', state: 'Michigan', type: 'B', date: 'February 2024' },
    { code: 'TX', state: 'Texas', type: 'A', date: 'February 2024' },
  ] },
  { id: 'notice', era: 'emergence', ...regulatoryMilestones[0] },
  { id: 'tur3-import', era: 'emergence', label: 'By December 2024', title: 'TUR-3 inactivated import reported', description: 'University of Maryland Extension reports a special approval for importing the subtype B vaccine.', source: { title: 'University of Maryland Extension aMPV FAQ', url: 'https://extension.umd.edu/resource/avian-metapneumovirus-ampv-frequently-asked-questions-faqs' } },
  { id: 'live-imports', era: 'response', ...regulatoryMilestones[1] },
  { id: 'snapshot', era: 'response', label: 'March 25, 2025', title: 'Seven vaccine imports documented', description: 'The U.S. outbreak study reports five modified-live and two inactivated imports in its snapshot.', source: sources.usStudy },
  { id: 'impact-review', era: 'response', label: '2023–2025 assessment period', title: 'U.S. poultry economic impact assessed', description: 'Texas A&M AgriLife reviews mortality, production effects and wider costs during the U.S. outbreak.', source: references.economics },
  { id: 'faq-update', era: 'response', ...regulatoryMilestones[2] },
];

// A tile map gives each state the same area. Coordinates are schematic grid positions.
export const stateTiles = [
  ['WA', 'MT', 'ND', 'MN', '', 'WI', 'MI', '', 'NY', 'VT', 'NH', 'ME'],
  ['OR', 'ID', 'WY', 'SD', 'IA', 'IL', 'IN', 'OH', 'PA', 'NJ', 'MA', ''],
  ['CA', 'NV', 'UT', 'CO', 'NE', 'MO', 'KY', 'WV', 'VA', 'MD', 'CT', 'RI'],
  ['', 'AZ', 'NM', 'KS', 'AR', 'TN', 'NC', 'SC', 'DE', '', '', ''],
  ['AK', 'HI', '', 'OK', 'LA', 'MS', 'AL', 'GA', '', '', '', ''],
  ['', '', 'TX', '', '', '', '', 'FL', '', '', '', ''],
];
