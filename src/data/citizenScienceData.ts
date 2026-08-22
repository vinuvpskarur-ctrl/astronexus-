import { CitizenScienceProject, InterestTrack } from '../types';

export const CITIZEN_SCIENCE_PROJECTS: CitizenScienceProject[] = [
  {
    id: 'cs-galaxy-zoo',
    name: 'Galaxy Zoo',
    provider: 'Zooniverse / Oxford / SDSS / ESA',
    domain: 'Extragalactic Astronomy',
    description: 'Classify morphological characteristics of distant galaxies (spiral arms, bars, mergers, ring structures) from SDSS, HST, and DECaLS telescope surveys.',
    studentRole: 'Visual morphology classification, ring and tidal debris identification, catalog cross-referencing.',
    difficulty: 'All Levels',
    dataTypes: ['Optical FITS cutouts', 'Multi-band color composites (g, r, z)', 'Consensus tables'],
    officialUrl: 'https://www.zooniverse.org/projects/zookeeper/galaxy-zoo',
    steps: [
      'Learn standard Hubble tuning fork & modern non-parametric morphological classification.',
      'Log into the official Zooniverse portal and complete the classification tutorial.',
      'Flag unusual candidates (e.g. collisional rings, tidal tails, overlapping pairs).',
      'Export target coordinates into AstroNexus notebooks for cutout analysis.'
    ]
  },
  {
    id: 'cs-planet-hunters',
    name: 'Planet Hunters: TESS',
    provider: 'Zooniverse / University of Oxford / NASA',
    domain: 'Exoplanet Science',
    description: 'Inspect brightness variations of hundreds of thousands of stars observed by NASA\'s Transiting Exoplanet Survey Satellite (TESS) to detect candidate planetary transits missed by automated algorithms.',
    studentRole: 'Identifying U-shaped dips in stellar light curves, distinguishing transit signals from stellar flare activity and binary eclipses.',
    difficulty: 'Introductory',
    dataTypes: ['Time-series photometry', 'Phase-folded light curves', 'TESS 2-min & 20-sec cadences'],
    officialUrl: 'https://www.zooniverse.org/projects/nora-dot-eisner/planet-hunters-tess',
    steps: [
      'Understand geometric planetary transit signatures vs. instrumental noise.',
      'Mark dip start, duration, and transit candidate depth across TESS light curves.',
      'Discuss candidate signals in the project community forum with volunteer science leads.',
      'Extract confirmed candidates via Lightkurve for modeling in Python.'
    ]
  },
  {
    id: 'cs-radio-galaxy',
    name: 'Radio Galaxy Zoo',
    provider: 'Zooniverse / ICRAR / CSIRO / LOFAR',
    domain: 'Radio Astronomy & Active Galactic Nuclei (AGN)',
    description: 'Match relativistic radio plasma jets imaged by radio interferometers (ASKAP, LOFAR, VLA) with their host supermassive black hole galaxies observed in infrared/optical.',
    studentRole: 'Associating radio lobes and core components with mid-infrared WISE host sources.',
    difficulty: 'Intermediate',
    dataTypes: ['Radio contours', 'Mid-infrared WISE imagery', 'Optical overlays'],
    officialUrl: 'https://www.zooniverse.org/projects/chrismrp/radio-galaxy-zoo-lofar',
    steps: [
      'Learn Fanaroff-Riley (FRI/FRII) radio galaxy jet morphology.',
      'Overlay radio emission contour levels over infrared sky surveys.',
      'Identify host galaxy positions between symmetrical jet lobes.',
      'Record candidate complex radio sources for study notes.'
    ]
  },
  {
    id: 'cs-supernova-hunters',
    name: 'Supernova Hunters',
    provider: 'Zooniverse / Queen\'s University Belfast / Pan-STARRS',
    domain: 'Time-Domain Astronomy & Supernovae',
    description: 'Search for exploding stars by reviewing optical difference images generated within hours of new observations by the Pan-STARRS telescope in Hawaii.',
    studentRole: 'Evaluating subtraction artifacts, cosmic ray hits, and genuine stellar explosion candidates.',
    difficulty: 'Introductory',
    dataTypes: ['Science frames', 'Reference template frames', 'Difference residual cutouts'],
    officialUrl: 'https://www.zooniverse.org/projects/dwright04/supernova-hunters',
    steps: [
      'Examine difference image residuals against reference images and science frames.',
      'Filter out camera bad pixels, diffraction spikes, and orbital satellite streaks.',
      'Flag real transient point-source candidates for rapid spectroscopic confirmation.',
      'Log explosion coordinates to track optical decay curves.'
    ]
  }
];

export const INTEREST_TRACKS: InterestTrack[] = [
  {
    id: 'track-astro',
    title: 'Observational Astronomy',
    tagline: 'Telescopes, surveys, and celestial coordinate systems',
    description: 'Master astronomical coordinate systems (RA/Dec, Galactic l/b), photometric filter bands (UBVRI, ugriz), and open sky surveys (SDSS, DESI, Pan-STARRS, SkyMapper).',
    keyTopics: ['Celestial Mechanics', 'Photometric Systems', 'Coordinate Transformations', 'Survey Archives'],
    toolsUsed: ['Aladin Lite', 'SAO DS9', 'Astroquery', 'SIMBAD / NED'],
    iconName: 'Telescope'
  },
  {
    id: 'track-astrophysics',
    title: 'Theoretical Astrophysics',
    tagline: 'The physical laws governing stars, radiation, and galaxies',
    description: 'Explore the fundamental physics of the cosmos: stellar structure and nucleosynthesis, hydrostatic equilibrium, black hole accretion discs, and cosmological expansion.',
    keyTopics: ['Stellar Evolution', 'Radiative Transfer', 'Gravitational Dynamics', 'Friedmann Equations'],
    toolsUsed: ['LaTeX', 'Wolfram Engine', 'Analytical Models', 'Scientific Literature'],
    iconName: 'Atom'
  },
  {
    id: 'track-python',
    title: 'Computational Astronomy & Python',
    tagline: 'Coding algorithms to process astronomical data',
    description: 'Learn scientific programming for astrophysics using the Python ecosystem: working with FITS images, tabular catalogs, and light curves.',
    keyTopics: ['FITS File I/O', 'Astropy Tables & Coordinates', 'NumPy & SciPy', 'Matplotlib Plotting'],
    toolsUsed: ['Python 3', 'Jupyter Lab', 'Astropy', 'Google Colab'],
    iconName: 'Code2'
  },
  {
    id: 'track-datascience',
    title: 'Astro-Data Science & Machine Learning',
    tagline: 'Analyzing high-volume surveys and time-domain streams',
    description: 'Apply statistical methods, clustering, regression, and convolutional neural networks to large astronomical catalogs and transient alert streams.',
    keyTopics: ['Lomb-Scargle Periodograms', 'Dimensionality Reduction', 'Supervised Classification', 'Outlier Detection'],
    toolsUsed: ['Scikit-learn', 'Lightkurve', 'Pandas', 'ALeRCE Client'],
    iconName: 'Database'
  },
  {
    id: 'track-physics',
    title: 'Fundamental Physics & Optics',
    tagline: 'Electromagnetism, thermodynamics, and quantum mechanics',
    description: 'Understand the underlying physical principles of astronomical detection: wave optics, CCD quantum efficiency, blackbody radiation, and atomic spectroscopy.',
    keyTopics: ['Planck Blackbody Distribution', 'Doppler Shifts', 'Diffraction Limits', 'Atomic Transitions'],
    toolsUsed: ['Spectroscopy Tools', 'Optical Simulation', 'Physics Problem Sets'],
    iconName: 'Zap'
  },
  {
    id: 'track-mathematics',
    title: 'Applied Mathematics & Statistics',
    tagline: 'Rigorous tools for scientific inference and uncertainty',
    description: 'Hone mathematical modeling skills: differential equations in orbital mechanics, Bayesian parameter estimation, Monte Carlo error propagation, and vector calculus.',
    keyTopics: ['Bayesian Inference', 'MCMC Sampling', 'Least-Squares Fitting', 'Error Propagation'],
    toolsUsed: ['Emcee', 'Corner.py', 'SciPy Optimize', 'Linear Algebra'],
    iconName: 'Sigma'
  },
  {
    id: 'track-research',
    title: 'Scientific Research Methodology',
    tagline: 'Formulating testable hypotheses and disciplined investigation',
    description: 'Learn how scientific inquiries are structured: designing control sets, documenting reproducible workflows, addressing systematic biases, and evaluating limitations.',
    keyTopics: ['Hypothesis Formulation', 'Systematic Error Analysis', 'Reproducibility', 'Null Result Valuation'],
    toolsUsed: ['Research Notebooks', 'Git Versioning', 'Open Science Framework'],
    iconName: 'Compass'
  },
  {
    id: 'track-writing',
    title: 'Scientific Communication & Writing',
    tagline: 'Communicating discoveries with clarity and integrity',
    description: 'Translate complex research into disciplined scientific writing: drafting research briefs, conference poster design, peer discussion, and accurate public summaries without hype.',
    keyTopics: ['Paper Structure', 'Citation Integrity', 'Data Visualization Design', 'Science Dissemination'],
    toolsUsed: ['Overleaf / LaTeX', 'Zotero / BibTeX', 'Vector Diagrams', 'Peer Review Protocols'],
    iconName: 'FileText'
  }
];
