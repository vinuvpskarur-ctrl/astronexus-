import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'anx-001',
    code: 'ANX-001',
    title: 'Galaxy Morphology Exploration',
    category: 'GALAXIES',
    subcategory: 'CITIZEN SCIENCE / MORPHOLOGY',
    status: 'PILOT',
    lead: 'Student Research Group',
    teamSize: '4 Students',
    dataset: 'Galaxy Zoo (SDSS DR14 & DECaLS subsets)',
    datasetUrl: 'https://data.galaxyzoo.org/',
    lastUpdated: 'August 2026',
    summary: 'A student research initiative exploring galaxy morphology classification and unusual ring structures through established citizen-science datasets and open astronomical imagery.',
    researchQuestion: 'How consistently can beginner student teams identify and categorize collisional ring galaxies vs. resonance rings in public optical sky surveys?',
    background: 'Ring galaxies represent rare dynamical states typically induced either by head-on galactic collisions or internal Lindblad resonances. By utilizing public classification tables from Galaxy Zoo and calibrated FITS cutouts from the DESI Legacy Imaging Surveys, student investigators inspect structural parameters.',
    dataSource: 'Sloan Digital Sky Survey (SDSS) DR14 & Dark Energy Camera Legacy Survey (DECaLS) public data releases via Astroquery and Galaxy Zoo consensus catalogs.',
    methodology: [
      'Query consensus classifications with ring probability thresholds (p_ring > 0.6).',
      'Download multi-band FITS cutouts (g, r, z bands) via SDSS SkyServer and Legacy Survey viewer.',
      'Perform color-composite stacking and basic surface brightness profile measurements using Python and Astropy.',
      'Cross-check candidate coordinates against SIMBAD and NASA/IPAC Extragalactic Database (NED) for known redshift values.'
    ],
    initialObservations: 'Preliminary pipeline tested on 50 sample cutouts. Found 8 plausible collisional ring candidates with asymmetric star-forming knots and 14 resonance barred systems. Systematic validation ongoing.',
    limitations: [
      'Optical resolution limits in survey cutouts preclude detailed kinematics without spectroscopic velocity maps.',
      'Sample selection bias toward high surface brightness rings.',
      'Non-professional verification status; all findings remain educational study notes.'
    ],
    references: [
      { title: 'Galaxy Zoo: Morphologies from SDSS', source: 'Lintott et al., MNRAS (2008)', link: 'https://doi.org/10.1111/j.1365-2966.2008.13689.x' },
      { title: 'The DESI Legacy Imaging Surveys', source: 'Dey et al., AJ (2019)', link: 'https://doi.org/10.3847/1538-3881/ab089d' }
    ],
    nextSteps: [
      'Expand verification set to 200 cataloged ring candidates.',
      'Draft an internal open-access student technical report detailing classification accuracy.',
      'Host a workshop on photometric cutout inspection in Python.'
    ],
    contributors: ['Vikas V S (Lead)', 'Open Student Cohort Alpha'],
    coordinates: 'RA 12h 30m / Dec +14° 20\'',
    difficulty: 'Introductory' as any
  },
  {
    id: 'anx-002',
    code: 'ANX-002',
    title: 'Variable Star Periodicity via AAVSO & TESS',
    category: 'STELLAR ASTRONOMY',
    subcategory: 'PHOTOMETRY & TIME-DOMAIN',
    status: 'PILOT',
    lead: 'Stellar Astronomy Working Group',
    teamSize: '3 Students',
    dataset: 'TESS Full Frame Images & AAVSO Photometric Database',
    datasetUrl: 'https://mast.stsci.edu/',
    lastUpdated: 'August 2026',
    summary: 'Investigating light curve periodicity in delta Scuti and eclipsing binary candidates using open TESS 2-minute cadence sectors.',
    researchQuestion: 'Can Lomb-Scargle periodograms generated in Python isolate secondary pulsation modes in short-period pulsating variables observed by TESS?',
    background: 'Pulsating variable stars allow astronomers to probe stellar interiors through asteroseismology. High-precision space photometry from the Transiting Exoplanet Survey Satellite (TESS) provides continuous baseline data accessible via the MAST archive.',
    dataSource: 'NASA Barbara A. Mikulski Archive for Space Telescopes (MAST) and AAVSO International Database.',
    methodology: [
      'Extract normalized flux time-series using the Lightkurve Python library.',
      'Filter systematic instrumental trends with regression cotrending basis vectors (CBVs).',
      'Compute Generalized Lomb-Scargle (GLS) periodograms to identify peak frequencies.',
      'Phase-fold light curves over primary and secondary harmonics to evaluate light curve asymmetry.'
    ],
    initialObservations: 'Successfully derived period solutions for 3 benchmark Delta Scuti stars matching published literature within 0.002% error margin.',
    limitations: [
      'Crowded field contamination in TESS 21-arcsecond pixels requires careful PSF aperture checking.',
      'High-order pulsation analysis requires advanced theoretical stellar models.'
    ],
    references: [
      { title: 'Lightkurve: Kepler and TESS time series analysis in Python', source: 'Lightkurve Collaboration (2018)', link: 'https://docs.lightkurve.org' },
      { title: 'Understanding Stellar Variability', source: 'AAVSO Variable Star Guide', link: 'https://www.aavso.org' }
    ],
    nextSteps: [
      'Compile student Jupyter notebook walkthroughs for phase-folding.',
      'Compare ground-based amateur observations from AAVSO with space-based TESS curves.'
    ],
    contributors: ['Vikas V S', 'AstroNexus Photometry Subgroup'],
    coordinates: 'TESS Sector 48 / Cygnus Field',
    difficulty: 'Intermediate'
  },
  {
    id: 'anx-003',
    code: 'ANX-003',
    title: 'Exoplanet Transit Light Curve Modeling',
    category: 'EXOPLANETS',
    subcategory: 'TRANSIT PHOTOMETRY',
    status: 'PLANNED',
    lead: 'Exoplanet Study Track',
    teamSize: 'Planned Cohort',
    dataset: 'NASA Exoplanet Archive & TESS Candidate Lists (TOIs)',
    datasetUrl: 'https://exoplanetarchive.ipac.caltech.edu/',
    lastUpdated: 'August 2026',
    summary: 'A planned educational investigation applying Mandel & Agol transit models to public exoplanet light curves to compute planetary radius and orbital inclination.',
    researchQuestion: 'How closely do student-derived planetary radii from open transit light curves match validated NASA Exoplanet Archive parameters?',
    background: 'When an exoplanet transits its host star, it produces a characteristic dip in apparent brightness proportional to (R_p / R_star)^2. Open Python tools like `batman` and `PyLightcurve` make transit fitting accessible to motivated high-school and undergraduate learners.',
    dataSource: 'NASA Exoplanet Archive Transit Service and TESS Object of Interest (TOI) catalog.',
    methodology: [
      'Select validated Hot Jupiter and Warm Neptune systems with high SNR.',
      'Retrieve detrended PDCSAP flux from MAST.',
      'Apply non-linear limb darkening models to fit transit depth, duration, and impact parameter.',
      'Calculate physical planetary radius using known stellar parameters from Gaia DR3.'
    ],
    initialObservations: 'Curriculum syllabus and notebook templates prepared. Awaiting initiation of student study cohort.',
    limitations: [
      'Limb-darkening coefficient uncertainties introduce systematic parameter degeneracies without multi-wavelength data.'
    ],
    references: [
      { title: 'Analytic Light Curves for Planetary Transit Searches', source: 'Mandel & Agol, ApJ (2002)', link: 'https://doi.org/10.1086/345520' }
    ],
    nextSteps: [
      'Finalize beginner-friendly interactive Jupyter template.',
      'Open participant applications in Q4 2026.'
    ],
    contributors: ['AstroNexus Curriculum Team'],
    difficulty: 'Intermediate'
  },
  {
    id: 'anx-004',
    code: 'ANX-004',
    title: 'Supernova & Fast Transient Alert Inspection',
    category: 'TRANSIENTS',
    subcategory: 'TIME-DOMAIN ASTROPHYSICS',
    status: 'PLANNED',
    lead: 'Time-Domain Astronomy Group',
    teamSize: 'Planned Cohort',
    dataset: 'Zwicky Transient Facility (ZTF) Public Stream & Fritz Broker',
    datasetUrl: 'https://www.ztf.caltech.edu/',
    lastUpdated: 'August 2026',
    summary: 'A planned initiative to monitor public astronomical broker feeds (e.g., ALeRCE, LASAIR) to learn transient classification (Type Ia, Core-Collapse, CVs).',
    researchQuestion: 'Can student reviewers quickly cross-correlate optical transient alerts with host galaxy morphology in survey archives?',
    background: 'Modern wide-field surveys generate hundreds of thousands of transient alerts per night. Community brokers use machine learning to filter candidates. Learning to inspect alert light curves and difference imaging cutouts builds essential time-domain literacy.',
    dataSource: 'ALeRCE and LASAIR broker feeds from Zwicky Transient Facility public surveys.',
    methodology: [
      'Access public alert streams using broker REST APIs.',
      'Examine difference-image subtraction quality and point-spread function consistency.',
      'Evaluate multi-epoch color evolution (g - r indices) over explosion rise times.'
    ],
    initialObservations: 'Methodology documentation under peer review within the student team.',
    limitations: [
      'High rate of bogus subtraction artifacts requires disciplined vetting.',
      'Rapid followup requires dedicated telescope access not available to independent student groups.'
    ],
    references: [
      { title: 'The Zwicky Transient Facility System Overview', source: 'Bellm et al., PASP (2019)', link: 'https://doi.org/10.1088/1538-3873/aaecbe' }
    ],
    nextSteps: [
      'Complete pilot tutorial notebooks with synthetic alert data.',
      'Establish a weekly transient review hour once active.'
    ],
    contributors: ['AstroNexus Transients Group'],
    difficulty: 'Advanced'
  }
];
