import React from 'react';
import { PageType } from '../types';
import { INTEREST_TRACKS } from '../data/citizenScienceData';
import { 
  Users, 
  Orbit, 
  ArrowRight, 
  ShieldCheck, 
  Compass, 
  BookOpen, 
  Code2, 
  Database, 
  Atom, 
  Zap, 
  Sigma, 
  FileText,
  Telescope,
  MessageSquare,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface CommunityPageProps {
  onNavigate: (page: PageType) => void;
}

export const CommunityPage: React.FC<CommunityPageProps> = ({ onNavigate }) => {
  const workflow = [
    { num: '01', title: 'JOIN', desc: 'Submit your application specifying interests, background, and goals.' },
    { num: '02', title: 'MEET', desc: 'Introduce yourself to international student peers and study leads.' },
    { num: '03', title: 'LEARN', desc: 'Engage with Paper Lab reading groups and Astro Data Python tutorials.' },
    { num: '04', title: 'BUILD', desc: 'Construct analysis notebooks, query astronomical APIs, and analyze catalogs.' },
    { num: '05', title: 'RESEARCH', desc: 'Form structured investigations around specific astronomical questions.' },
    { num: '06', title: 'SHARE', desc: 'Present study notes, posters, and educational visualizations.' }
  ];

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case 'Telescope': return <Telescope className="w-5 h-5 text-cyan-400" />;
      case 'Atom': return <Atom className="w-5 h-5 text-indigo-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-emerald-400" />;
      case 'Database': return <Database className="w-5 h-5 text-sky-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Sigma': return <Sigma className="w-5 h-5 text-violet-400" />;
      case 'Compass': return <Compass className="w-5 h-5 text-teal-400" />;
      case 'FileText': return <FileText className="w-5 h-5 text-rose-400" />;
      default: return <SparklesIcon className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
          <Users className="w-3.5 h-3.5" />
          <span>STUDENT RESEARCH FELLOWSHIP</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          A GLOBAL COMMUNITY OF<br />
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            CURIOUS MINDS.
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          AstroNexus welcomes motivated pre-university and early undergraduate students across astronomy, astrophysics, physics, programming, mathematics, statistics, scientific writing, and data science.
        </p>
      </div>

      {/* 2. Community Workflow: 6-step cycle */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            HOW WE COLLABORATE
          </span>
          <h2 className="font-display font-bold text-2xl text-white mt-1">
            The Community Lifecycle
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {workflow.map((step) => (
            <div 
              key={step.num}
              className="p-4 rounded-xl bg-[#080d19] border border-slate-800 flex flex-col justify-between space-y-3 hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="font-mono text-xs font-bold text-cyan-400">
                  {step.num}
                </div>
                <div className="font-display font-bold text-sm text-slate-100">
                  {step.title}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-600">
                WORKFLOW STEP
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interest Tracks (8 Areas from Prompt) */}
      <section className="space-y-8">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            SPECIALIZATION PATHS
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
            Interest & Discipline Tracks
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mt-1">
            Students can participate across one or more interdisciplinary tracks based on their academic curiosities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INTEREST_TRACKS.map((track) => (
            <div 
              key={track.id}
              className="p-6 rounded-2xl bg-[#080d19] border border-slate-800/90 hover:border-cyan-500/40 hover:bg-[#0a1122] transition-all flex flex-col justify-between space-y-4 shadow-lg group"
            >
              <div className="space-y-3">
                <div className="p-2.5 rounded-xl bg-[#05080f] w-fit border border-slate-800">
                  {getTrackIcon(track.iconName)}
                </div>

                <div>
                  <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                    {track.title}
                  </h3>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {track.tagline}
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {track.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Core Focus:</div>
                  <div className="flex flex-wrap gap-1">
                    {track.keyTopics.map((k, i) => (
                      <span key={i} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono text-cyan-400/90 pt-2 flex items-center gap-1">
                <span>Tools: {track.toolsUsed.slice(0, 2).join(', ')}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Code of Conduct & Evidence Culture */}
      <section className="p-8 sm:p-10 rounded-3xl bg-[#070b16] border border-slate-800 space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            COMMUNITY CULTURE
          </span>
          <h2 className="font-display font-bold text-2xl text-white mt-1">
            Our Principles of Discussion & Conduct
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300 leading-relaxed">
          <div className="p-4 rounded-xl bg-[#080e1c] border border-slate-800 space-y-2">
            <div className="font-display font-bold text-white text-sm">
              Evidence-Based Inquiries
            </div>
            <p className="text-slate-400">
              Discussions ground claims in published literature, observational datasets, and physical principles. We welcome speculation only when labeled as such and tested against data.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080e1c] border border-slate-800 space-y-2">
            <div className="font-display font-bold text-white text-sm">
              Welcoming & Supportive
            </div>
            <p className="text-slate-400">
              Everyone starts somewhere. Experienced coders mentor beginners in Python, while physics students assist with theoretical formulations without elitism or jargon gatekeeping.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080e1c] border border-slate-800 space-y-2">
            <div className="font-display font-bold text-white text-sm">
              Safety & Integrity
            </div>
            <p className="text-slate-400">
              Because our network includes pre-university minors, all discussions adhere to strict youth safety guidelines and anti-harassment standards.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Join Network Banner */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-indigo-950/40 border border-cyan-800/50 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Find Your Research Cohort
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Apply to connect with students who share your passion for galaxies, stellar physics, Python, and the deep cosmos.
          </p>
        </div>

        <button
          onClick={() => onNavigate('join')}
          className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-bold text-xs tracking-wide shadow-lg shadow-cyan-950 inline-flex items-center gap-2"
        >
          <span>SUBMIT APPLICATION</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

    </div>
  );
};

function SparklesIcon(props: any) {
  return <Orbit {...props} />;
}
