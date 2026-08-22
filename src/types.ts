export type PageType = 
  | 'home' 
  | 'about' 
  | 'projects' 
  | 'research' 
  | 'citizen-science' 
  | 'paper-lab' 
  | 'community' 
  | 'join';

export type ProjectStatus = 'PILOT' | 'PLANNED' | 'ACTIVE' | 'ARCHIVED';

export type ResearchCategory = 
  | 'ALL'
  | 'GALAXIES'
  | 'COSMOLOGY'
  | 'EXOPLANETS'
  | 'STELLAR ASTRONOMY'
  | 'TRANSIENTS'
  | 'ASTROPHYSICS'
  | 'DATA SCIENCE';

export interface Project {
  id: string;
  code: string;
  title: string;
  category: ResearchCategory;
  subcategory: string;
  status: ProjectStatus;
  lead: string;
  teamSize: string;
  dataset: string;
  datasetUrl?: string;
  lastUpdated: string;
  summary: string;
  researchQuestion: string;
  background: string;
  dataSource: string;
  methodology: string[];
  initialObservations: string;
  limitations: string[];
  references: { title: string; link?: string; source: string }[];
  nextSteps: string[];
  contributors: string[];
  coordinates?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface PaperReview {
  id: string;
  title: string;
  authors: string;
  field: string;
  year: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  topics: string[];
  summary: string;
  researchQuestion: string;
  dataUsed: string;
  analysisMethod: string;
  findings: string;
  uncertainties: string;
  arxivUrl?: string;
  doi?: string;
  discussionNotesCount: number;
}

export interface CitizenScienceProject {
  id: string;
  name: string;
  provider: string;
  domain: string;
  description: string;
  studentRole: string;
  difficulty: 'All Levels' | 'Introductory' | 'Intermediate';
  dataTypes: string[];
  officialUrl: string;
  steps: string[];
}

export interface InterestTrack {
  id: string;
  title: string;
  tagline: string;
  description: string;
  keyTopics: string[];
  toolsUsed: string[];
  iconName: string;
}

export interface ApplicationFormData {
  firstName: string;
  lastName: string;
  country: string;
  ageRange: string;
  email: string;
  areaOfInterest: string;
  currentExperience: string;
  programmingExperience: string;
  astronomyExperience: string;
  whyJoin: string;
  projectGoal: string;
  guardianConsent: boolean;
}
