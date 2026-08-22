import React, { useState } from 'react';
import { PageType, CitizenScienceProject } from '../types';
import { CITIZEN_SCIENCE_PROJECTS } from '../data/citizenScienceData';
import { 
  Radio, 
  Sparkles, 
  ExternalLink, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Compass, 
  Users, 
  HelpCircle,
  Database,
  Search
} from 'lucide-react';

interface CitizenSciencePageProps {
  onNavigate: (page: PageType) => void;
}

export const CitizenSciencePage: React.FC<CitizenSciencePageProps> = ({ onNavigate }) => {
  const [activeProject, setActiveProject] = useState<CitizenScienceProject | null>(CITIZEN_SCIENCE_PROJECTS[0]);

  const pathwaySteps = [
    { num: '01', title: 'CHOOSE PROJECT', desc: 'Select an astronomical domain: galaxies, exoplanets, radio jets, or transient supernovae.' },
    { num: '02', title: 'LEARN THE TASK', desc: 'Complete the standardized classification tutorial on the official platform.' },
    { num: '03', title: 'CLASSIFY DATA', desc: 'Perform visual inspection and morphology tagging on survey cutouts.' },
    { num: '04', title: 'ANALYZE', desc: 'Download sample consensus coordinates into Python to cross-reference catalogs.' },
    { num: '05', title: 'ASK QUESTIONS', desc: 'Formulate hypotheses regarding unusual morphologies or peculiar light curves.' },
    { num: '06', title: 'SHARE FINDINGS', desc: 'Document study notes and share methodology insights within student teams.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
          <Radio className="w-3.5 h-3.5" />
          <span>COLLABORATIVE DISCOVERY</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
          SCIENCE IS COLLABORATIVE.
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Modern astronomical telescopes generate data far faster than algorithms or professional teams can process alone. Citizen science bridges that gap by enabling students to classify, discover, and inspect real astrophysical phenomena.
        </p>
      </div>

      {/* 2. Visual Pathway: 6-step flow */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            THE STUDENT PATHWAY
          </span>
          <h2 className="font-display font-bold text-2xl text-white mt-1">
            How to Move from Classifier to Investigator
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {pathwaySteps.map((step, idx) => (
            <div 
              key={step.num}
              className="p-4 rounded-xl bg-[#080d19] border border-slate-800 flex flex-col justify-between space-y-3 relative hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="font-mono text-xs font-bold text-cyan-400">
                  STEP {step.num}
                </div>
                <div className="font-display font-bold text-sm text-slate-100">
                  {step.title}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-600">
                ASTRONEXUS PATH
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Three Informational Explanations */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* What is Citizen Science? */}
        <div className="p-6 rounded-2xl bg-[#080e1c] border border-slate-800 space-y-3">
          <div className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
            01 // DEFINITION
          </div>
          <h3 className="font-display font-bold text-lg text-white">
            What is Citizen Science?
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Citizen science in astronomy is the practice of public participation in scientific research. Volunteers analyze authentic images from surveys like SDSS, Hubble, and TESS to identify patterns that computer algorithms struggle to detect reliably.
          </p>
        </div>

        {/* Why It Matters */}
        <div className="p-6 rounded-2xl bg-[#080e1c] border border-slate-800 space-y-3">
          <div className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">
            02 // SCIENTIFIC IMPACT
          </div>
          <h3 className="font-display font-bold text-lg text-white">
            Why It Matters
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Human eyes excel at spatial pattern recognition—spotting odd galaxy interactions, rare gravitational lenses, green peas, and subtle exoplanet transit dips that automated threshold pipelines filter out as noise.
          </p>
        </div>

        {/* How AstroNexus Uses It */}
        <div className="p-6 rounded-2xl bg-[#080e1c] border border-slate-800 space-y-3">
          <div className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
            03 // OUR APPROACH
          </div>
          <h3 className="font-display font-bold text-lg text-white">
            How AstroNexus Uses It
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Rather than stopping at clicking buttons, AstroNexus students use citizen science as an entry point. We take candidate objects flagged during classifications and study their coordinates in Python, SIMBAD, and FITS viewers.
          </p>
        </div>

      </section>

      {/* 4. Active Citizen Science Campaigns / Platforms */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            ESTABLISHED PLATFORMS
          </span>
          <h2 className="font-display font-bold text-2xl text-white mt-1">
            Official Recommended Platforms
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl mt-1">
            We guide students into official, verified citizen-science initiatives run by international academic institutions and research consortia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CITIZEN_SCIENCE_PROJECTS.map((proj) => (
            <div 
              key={proj.id}
              className="p-6 rounded-2xl bg-[#080d19] border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-5 shadow-lg"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400 font-semibold px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800/40">
                    {proj.domain}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {proj.difficulty}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl text-white">
                    {proj.name}
                  </h3>
                  <div className="text-xs font-mono text-slate-400 mt-0.5">
                    Lead: {proj.provider}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {proj.description}
                </p>

                <div className="p-3 rounded-xl bg-[#060912] border border-slate-800 text-xs font-mono space-y-1">
                  <div className="text-slate-500 text-[10px] uppercase">Student Role:</div>
                  <div className="text-slate-300">{proj.studentRole}</div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="text-slate-500 font-mono text-[10px] uppercase">Data Formats:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.dataTypes.map((dt, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-mono">
                        {dt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <a
                  href={proj.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800/50 text-xs font-mono font-medium flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Official Zooniverse Hub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. How to Get Started CTA */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[#080e1e] border border-cyan-800/50 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            GETTING STARTED
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Start Your First Classification Session
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Join the AstroNexus network to participate in group citizen-science sessions, discuss anomalous targets with student peers, and learn how to extract survey data into Python.
          </p>
        </div>

        <button
          onClick={() => onNavigate('join')}
          className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-bold text-xs tracking-wide shadow-lg shadow-cyan-950 inline-flex items-center gap-2"
        >
          <span>APPLY TO JOIN CITIZEN SCIENCE SESSIONS</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

    </div>
  );
};
