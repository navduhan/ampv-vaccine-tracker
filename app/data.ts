export const sources = {
  notice: {
    title: 'USDA CVB Notice 24-10',
    url: 'https://www.usda.gov/guidance-documents/veterinary-biologics/aphis/veterinary-vaccines-and-veterinary-diagnostic-products-targeting-avian-metapneumovirus-all-subtypes',
  },
  faq: {
    title: 'USDA APHIS aMPV questions and answers',
    url: 'https://www.aphis.usda.gov/veterinary-biologics/avian-metapneumovirus-questions-answers',
  },
  licensed: {
    title: 'USDA licensed product information',
    url: 'https://www.aphis.usda.gov/veterinary-biologics/licensed-products',
  },
  codebook: {
    title: 'July 2026 USDA product codebook, p. 18',
    url: 'https://www.aphis.usda.gov/sites/default/files/currentprodcodebook.pdf#page=21',
  },
  productSummaries: {
    title: 'USDA product studies and summaries',
    url: 'https://www.aphis.usda.gov/veterinary-biologics/product-summaries',
  },
  usStudy: {
    title: 'Zhang et al. (2025), U.S. outbreak study',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12345154/',
  },
  duhanStudy: {
    title: 'Duhan et al. (2026), U.S. aMPV genomic surveillance',
    url: 'https://doi.org/10.3389/fcimb.2026.1882507',
  },
  selimStudy: {
    title: 'Selim et al. (2026), U.S. aMPV outbreak surveillance',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41739611/',
  },
  boehringer: {
    title: 'Boehringer Ingelheim, January 2025',
    url: 'https://animalhealth.boehringer-ingelheim.com/articles/poultry-avian-metapneumovirus-vaccines-usda-authorizes-importation',
  },
  tur3: {
    title: 'Boehringer Ingelheim interview, January 2026',
    url: 'https://modernpoultry.media/wp-content/uploads/2026/01/MP_BI016-IndustryInsights_single-page-v3c.pdf#page=1',
  },
  hipra: {
    title: 'HIPRA and Elanco U.S. import announcement',
    url: 'https://www.hipra.com/en/press/press-releases/hipra-and-elanco-partner-to-introduce-two-avian-metapneumovirus-ampv-vaccines-us',
  },
  elanco: {
    title: 'Elanco U.S. product and permit information',
    url: 'https://farmanimal.elanco.com/us/poultry/article/reliable-ampv-vaccines-US',
  },
  review: {
    title: '2026 Viruses review, Table 5',
    url: 'https://www.mdpi.com/1999-4915/18/7/781#viruses-18-00781-t005',
  },
  poulvacLabel: {
    title: 'European product information for Poulvac TRT',
    url: 'https://medicines.health.europa.eu/veterinary/sk/documents/download/31227b39-a056-4793-9bd2-dcf5687b27f1#page=13',
  },
  broilerStudy: {
    title: 'Ball et al. (2022), broiler challenge study',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35099352/',
  },
  lab: {
    title: 'University of Georgia Poultry Diagnostic and Research Center',
    url: 'https://vet.uga.edu/diagnostic-service-labs/pdrc-diagnostic-services/avian-metapneumovirus/',
  },
  hipraShs: {
    title: 'HIPRA product page for HIPRAVIAR SHS',
    url: 'https://www.hipra.com/en/animal-health/products/hipraviar-shs',
  },
  hipraShsLabel: {
    title: 'Spain AEMPS product information for HIPRAVIAR SHS',
    url: 'https://cimavet.aemps.es/cimavet/pdfs/es/ft/2238%20ESP/2238_ESP_ft.pdf',
  },
} as const;

export type SourceId = keyof typeof sources;
export type Subtype = 'A' | 'B' | 'Unspecified';
export type VaccineStatus = 'import' | 'licensed' | 'experimental' | 'reference';
type Species = 'Chickens' | 'Turkeys';

export type VaccineRecord = {
  id: string;
  name: string;
  manufacturer: string;
  subtype: Subtype;
  species: Species[];
  status: VaccineStatus;
  formulation: string;
  referenceDate: string;
  note: string;
  sources: SourceId[];
};

export const statusLabels: Record<VaccineStatus, string> = {
  import: 'Reported U.S. import',
  licensed: 'USDA catalog listing',
  experimental: 'Experimental pathway',
  reference: 'Overseas reference',
};

export const records: VaccineRecord[] = [
  {
    id: 'nemovac',
    name: 'NEMOVAC',
    manufacturer: 'Boehringer Ingelheim',
    subtype: 'B',
    species: ['Chickens'],
    status: 'import',
    formulation: 'Modified live',
    referenceDate: 'January 28, 2025',
    note: 'The manufacturer announced emergency import authorization for use in chickens in January 2025. The U.S. outbreak study identifies the vaccine as subtype B.',
    sources: ['boehringer', 'usStudy'],
  },
  {
    id: 'aviffa-rti',
    name: 'AVIFFA RTI',
    manufacturer: 'Boehringer Ingelheim',
    subtype: 'B',
    species: ['Turkeys'],
    status: 'import',
    formulation: 'Modified live',
    referenceDate: 'January 28, 2025',
    note: 'The January 2025 U.S. announcement specified turkeys. A later manufacturer interview also mentions chickens. This species tag follows the original announcement. Consult current permit terms for the applicable species.',
    sources: ['boehringer', 'tur3', 'usStudy'],
  },
  {
    id: 'poulvac-trt',
    name: 'Poulvac TRT',
    manufacturer: 'Zoetis',
    subtype: 'A',
    species: ['Turkeys'],
    status: 'import',
    formulation: 'Modified live',
    referenceDate: 'March 25, 2025',
    note: 'Reported in the U.S. study’s March 2025 import snapshot. The species shown follows the linked European label. The U.S. permit scope may differ.',
    sources: ['usStudy', 'poulvacLabel'],
  },
  {
    id: 'respivac-ampv',
    name: 'RESPIVAC aMPV',
    manufacturer: 'HIPRA',
    subtype: 'B',
    species: ['Chickens'],
    status: 'import',
    formulation: 'Modified live',
    referenceDate: 'January 20, 2026',
    note: 'The U.S. distributor reports a permit for this subtype B product and describes its use in chickens.',
    sources: ['hipra', 'elanco', 'usStudy'],
  },
  {
    id: 'hipraviar-trt',
    name: 'HIPRAVIAR TRT',
    manufacturer: 'HIPRA',
    subtype: 'B',
    species: ['Chickens', 'Turkeys'],
    status: 'import',
    formulation: 'Inactivated',
    referenceDate: 'January 20, 2026',
    note: 'The U.S. distributor reports a permit for this inactivated product and lists chicken and turkey uses.',
    sources: ['hipra', 'elanco', 'usStudy'],
  },
  {
    id: 'tur-3',
    name: 'TUR-3',
    manufacturer: 'Boehringer Ingelheim',
    subtype: 'B',
    species: ['Chickens', 'Turkeys'],
    status: 'import',
    formulation: 'Inactivated',
    referenceDate: 'March 25, 2025',
    note: 'Reported as an inactivated subtype B import in the U.S. study. A later manufacturer interview describes turkey and chicken use.',
    sources: ['usStudy', 'tur3'],
  },
  {
    id: 'vaxxon-shs',
    name: 'Vaxxon SHS',
    manufacturer: 'Vaxxinova',
    subtype: 'B',
    species: ['Chickens', 'Turkeys'],
    status: 'import',
    formulation: 'Modified live',
    referenceDate: 'March 25, 2025',
    note: 'Reported in the U.S. study’s March 2025 import snapshot. Species tags follow the 2026 review. Consult the current U.S. permit for permitted uses.',
    sources: ['usStudy', 'review'],
  },
  {
    id: '1a3120',
    name: 'Avian Pneumovirus Vaccine',
    manufacturer: 'USDA product code 1A31.20',
    subtype: 'Unspecified',
    species: [],
    status: 'licensed',
    formulation: 'Modified live',
    referenceDate: 'July 6, 2026',
    note: 'The USDA product codebook lists product code 1A31.20 under establishment 368. The catalog entry leaves subtype, species and trade name unspecified.',
    sources: ['codebook', 'licensed'],
  },
  {
    id: 'autogenous',
    name: 'Autogenous vaccine pathway',
    manufacturer: 'USDA Center for Veterinary Biologics',
    subtype: 'Unspecified',
    species: [],
    status: 'experimental',
    formulation: 'Inactivated',
    referenceDate: 'January 13, 2026',
    note: 'APHIS describes an experimental pathway for inactivated autogenous vaccines. This entry summarizes the pathway. Eligibility and product terms are specific to the authorization.',
    sources: ['faq', 'notice'],
  },
  {
    id: 'hipraviar-shs',
    name: 'HIPRAVIAR SHS',
    manufacturer: 'HIPRA',
    subtype: 'Unspecified',
    species: ['Chickens', 'Turkeys'],
    status: 'reference',
    formulation: 'Modified live',
    referenceDate: 'Checked December 11, 2026',
    note: 'The species tags follow the Spanish product information. HIPRAVIAR SHS has its own label. The U.S. import announcement identifies HIPRAVIAR TRT and RESPIVAC aMPV.',
    sources: ['hipraShs', 'hipraShsLabel', 'hipra'],
  },
];

export const evidence: { kind: string; title: string; description: string; source: SourceId }[] = [
  {
    kind: 'USDA guidance',
    title: 'Licensing, permits and diagnostics',
    description: 'APHIS explains the U.S. permit pathway, experimental autogenous products and diagnostic kit importation.',
    source: 'faq',
  },
  {
    kind: 'USDA resource',
    title: 'Product-specific study summaries',
    description: 'Search USDA’s published safety and efficacy summaries by trade name, agent or product code.',
    source: 'productSummaries',
  },
  {
    kind: 'Peer-reviewed study',
    title: 'Subtypes A and B in U.S. poultry',
    description: 'This outbreak study documents detections and describes U.S. vaccine imports as of March 2025.',
    source: 'usStudy',
  },
  {
    kind: 'Peer-reviewed study',
    title: 'Cross-protection in broilers',
    description: 'A controlled broiler study examined a subtype B vaccine against subtype A and B challenge. The findings apply to the vaccine and conditions studied.',
    source: 'broilerStudy',
  },
  {
    kind: 'Diagnostic laboratory',
    title: 'aMPV testing resources',
    description: 'The University of Georgia poultry diagnostic center describes its testing services and provides laboratory contact information.',
    source: 'lab',
  },
  {
    kind: 'Peer-reviewed review',
    title: 'Vaccines reported in the U.S.',
    description: 'Table 5 summarizes subtype, formulation and target species for reported vaccine imports.',
    source: 'review',
  },
];
