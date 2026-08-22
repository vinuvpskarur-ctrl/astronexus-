import React, { useState } from 'react';
import { PageType, Project } from '../types';
import { HeroVisual } from '../components/HeroVisual';
import { ProjectModal } from '../components/ProjectModal';
import { PROJECTS_DATA } from '../data/projectsData';
import { 
  Radio, 
  BookOpen, 
  FolderGit2, 
  Code2, 
  Users, 
  ArrowRight, 
  Sparkles, 
  Compass, 
  ShieldCheck, 
  Layers, 
  ChevronRight, 
  Activity, 
  Terminal,
  FileText,
  Search
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onSelectProject: (project: Project) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const featuredProject = PROJECTS_DATA[0]; // ANX-001 Galaxy Hunters

  const handleOpenProjectModal = (proj: Project) => {
    setActiveModalProject(proj);
  };

  const steps = [
    { num: '01', title: 'DISCOVER', desc: 'Explore astronomy and identify questions that interest you.' },
    { num: '02', title: 'PARTICIPATE', desc: 'Join citizen-science projects and work with real astronomical data.' },
    { num: '03', title: 'INVESTIGATE', desc: 'Form research questions and analyze evidence.' },
    { num: '04', title: 'COLLABORATE', desc: 'Work with other students, mentors and researchers where available.' },
    { num: '05', title: 'SHARE', desc: 'Publish responsible reports, visualizations, presentations and research outputs.' }
  ];

  const whatWeDoCards = [
    {
      id: 'citizen-science',
      title: 'CITIZEN SCIENCE',
      desc: 'Contribute to real scientific projects using astronomical datasets and established citizen-science platforms.',
      icon: <Radio className="w-5 h-5 text-cyan-400" />,
      targetPage: 'citizen-science' as PageType,
      tag: 'COLLABORATIVE OBSERVATION'
    },
    {
      id: 'student-research',
      title: 'STUDENT RESEARCH',
      desc: 'Turn interesting questions into structured investigations using public astronomical data.',
      icon: <Compass className="w-5 h-5 text-indigo-400" />,
      targetPage: 'projects' as PageType,
      tag: 'STRUCTURED INQUIRY'
    },
    {
      id: 'paper-lab',
      title: 'PAPER LAB',
      desc: 'Read, discuss and understand real astronomy and astrophysics research papers.',
      icon: <BookOpen className="w-5 h-5 text-violet-400" />,
      targetPage: 'paper-lab' as PageType,
      tag: 'LITERATURE ANALYSIS'
    },
    {
      id: 'astro-data-lab',
      title: 'ASTRO DATA LAB',
      desc: 'Learn Python, statistics, visualization and data analysis through astronomical problems.',
      icon: <Code2 className="w-5 h-5 text-emerald-400" />,
      targetPage: 'research' as PageType,
      tag: 'PYTHON & ASTROPY'
    },
    {
      id: 'global-collaboration',
      title: 'GLOBAL COLLABORATION',
      desc: 'Work with students from different countries and disciplines.',
      icon: <Users className="w-5 h-5 text-blue-400" />,
      targetPage: 'community' as PageType,
      tag: 'CROSS-BORDER TEAMS'
    }
  ];

  const progressionNodes = [
    'CURIOUS',
    'LEARN',
    'EXPLORE',
    'ANALYZE',
    'COLLABORATE',
    'SHARE'
  ];

  return (
    <div className="space-y-20 sm:space-y-28 pb-20">
      
      {/* 6. HERO SECTION */}
      <section className="relative pt-6 sm:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Typography & CTAs */}
            <div className="lg:col-span-6 space-y-6 text-left">
              
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0b1120] border border-cyan-800/40 text-cyan-300 text-xs font-mono tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>GLOBAL STUDENT ASTRONOMY RESEARCH NETWORK</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-1">
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-100 leading-[1.1]">
                  THE UNIVERSE IS WAITING.
                </h1>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent leading-[1.1]">
                  START EXPLORING.
                </h1>
              </div>

              {/* Supporting Text */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                AstroNexus connects ambitious students across the world with citizen science, astronomical data, research projects, and scientific collaboration.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  id="hero-join-project-btn"
                  onClick={() => onNavigate('projects')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-display font-bold text-sm tracking-wide transition-all shadow-lg shadow-cyan-950/60 flex items-center justify-center gap-2 group"
                >
                  <span>JOIN A PROJECT</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="hero-explore-research-btn"
                  onClick={() => onNavigate('research')}
                  className="px-6 py-3.5 rounded-xl bg-[#090e1c] hover:bg-slate-800/80 text-slate-200 hover:text-white font-display font-semibold text-sm border border-slate-700/80 transition-all flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                  <span>EXPLORE RESEARCH</span>
                </button>
              </div>

              {/* Sub-meta statement */}
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Open Data • Pre-University Inquiry • Scientific Rigor</span>
              </div>

            </div>

            {/* Right Column: Interactive Astronomical Visualization Canvas */}
            <div className="lg:col-span-6 w-full">
              <HeroVisual />
            </div>

          </div>

        </div>
      </section>

      {/* 7. STATISTICS STRIP (Scientific & Honest Placeholders) */}
      <section className="border-y border-slate-800/80 bg-[#05080f]/90 py-8 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            
            <div className="text-center p-3 rounded-xl bg-[#070b16]/60 border border-slate-800/60">
              <div className="font-mono font-extrabold text-2xl sm:text-3xl text-cyan-400">
                02
              </div>
              <div className="text-[11px] font-mono font-medium text-slate-300 mt-1 uppercase tracking-wider">
                ACTIVE PILOT PROJECTS
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                (ANX-001 & ANX-002)
              </div>
            </div>

            <div className="text-center p-3 rounded-xl bg-[#070b16]/60 border border-slate-800/60">
              <div className="font-mono font-extrabold text-2xl sm:text-3xl text-indigo-400">
                04
              </div>
              <div className="text-[11px] font-mono font-medium text-slate-300 mt-1 uppercase tracking-wider">
                RESEARCH WORKING TEAMS
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                (Cohort Formation Stage)
              </div>
            </div>

            <div className="text-center p-3 rounded-xl bg-[#070b16]/60 border border-slate-800/60">
              <div className="font-mono font-extrabold text-2xl sm:text-3xl text-amber-400">
                00
              </div>
              <div className="text-[11px] font-mono font-medium text-slate-300 mt-1 uppercase tracking-wider">
                PUBLISHED STUDIES
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                (Honest Early Milestone)
              </div>
            </div>

            <div className="text-center p-3 rounded-xl bg-[#070b16]/60 border border-slate-800/60">
              <div className="font-mono font-extrabold text-2xl sm:text-3xl text-emerald-400">
                GLOBAL
              </div>
              <div className="text-[11px] font-mono font-medium text-slate-300 mt-1 uppercase tracking-wider">
                STUDENT NETWORK
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                (Open Pre-University Roster)
              </div>
            </div>

          </div>

          <div className="mt-4 text-center">
            <span className="text-[10px] font-mono text-slate-500">
              * AstroNexus maintains complete scientific transparency. Metrics represent verified initial pilot status, not inflated claims.
            </span>
          </div>

        </div>
      </section>

      {/* 8. THE IDEA — WHY ASTRONEXUS? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#070c18] border border-slate-800/90 relative overflow-hidden shadow-2xl">
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
              WHY ASTRONEXUS?
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-100 tracking-tight leading-tight">
              Research shouldn't have to wait for university.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Astronomy is increasingly powered by open data, citizen science, computational tools, and global collaboration. AstroNexus gives motivated students a structured pathway to move from curiosity to scientific investigation.
            </p>
          </div>

          {/* Horizontal Progression Flow */}
          <div className="mt-10 pt-8 border-t border-slate-800">
            <div className="text-xs font-mono text-slate-400 mb-4 uppercase tracking-wider">
              Student Scientific Progression Pathway:
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {progressionNodes.map((node, idx) => (
                <div 
                  key={node} 
                  className="relative p-3.5 rounded-xl bg-[#0a1020] border border-slate-800/80 flex flex-col justify-between hover:border-cyan-500/50 transition-colors group"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-1">
                    <span>PHASE 0{idx + 1}</span>
                    {idx < progressionNodes.length - 1 && (
                      <span className="hidden lg:inline text-cyan-500 font-bold group-hover:translate-x-0.5 transition-transform">→</span>
                    )}
                  </div>
                  <div className="font-mono font-bold text-xs sm:text-sm text-cyan-300 group-hover:text-cyan-200">
                    {node}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 9. WHAT WE DO (5 Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            CORE PILLARS
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-100 mt-1">
            What We Do
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1">
            Structured modules designed to cultivate genuine research habits, computational skills, and scientific integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatWeDoCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onNavigate(card.targetPage)}
              className="group p-6 rounded-2xl bg-[#080d19] border border-slate-800/90 hover:border-cyan-500/60 hover:bg-[#0a1122] transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6 shadow-lg shadow-black/20"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                    {card.tag}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Explore Module</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. HOW IT WORKS (5-step timeline) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            METHODOLOGY TIMELINE
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-100 mt-1">
            FROM CURIOSITY TO RESEARCH.
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1">
            Every step emphasizes evidence over speculation, reproducible methods, and responsible scientific dissemination.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 relative">
          {steps.map((step, idx) => (
            <div 
              key={step.num}
              className="p-5 rounded-2xl bg-[#080d19] border border-slate-800/80 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-2">
                <div className="font-mono text-xl font-bold text-cyan-400/90">
                  {step.num}
                </div>
                <div className="font-display font-bold text-sm text-slate-200">
                  {step.title}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/60">
                STEP {step.num} // 05
              </div>
            </div>
          ))}
        </div>

        {/* Responsible research disclaimer */}
        <div className="p-4 rounded-xl bg-[#080e1c] border border-slate-800 text-xs text-slate-400 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <span>
            <strong>Note on Responsible Scientific Output:</strong> AstroNexus never guarantees academic publication or major astronomical discoveries. Research outputs may include student study reports, conference posters, data visualizations, reproducible notebooks, or — where appropriate — peer-reviewed scientific manuscripts.
          </span>
        </div>
      </section>

      {/* 11. FEATURED PROJECT CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            HIGHLIGHTED INITIATIVE
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-100 mt-1">
            Featured Investigation
          </h2>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#080e1e] via-[#091024] to-[#070b16] border border-cyan-800/40 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 font-mono text-xs font-bold border border-cyan-800/60">
                  PROJECT 001
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 font-mono text-[10px] font-semibold border border-amber-800/60 uppercase">
                  STATUS: {featuredProject.status}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {featuredProject.subcategory}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                {featuredProject.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {featuredProject.summary}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs pt-2">
                <div className="p-2.5 rounded-lg bg-[#0a1226] border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">DATASET:</span>
                  <span className="text-slate-200 font-medium">SDSS DR14 & DECaLS</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0a1226] border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">TEAM:</span>
                  <span className="text-slate-200 font-medium">Cohort Alpha (4)</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0a1226] border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">TARGET:</span>
                  <span className="text-cyan-300 font-medium">Ring Galaxies</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  id="view-featured-project-btn"
                  onClick={() => handleOpenProjectModal(featuredProject)}
                  className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-bold text-xs tracking-wide transition-all shadow-md shadow-cyan-950 flex items-center gap-2"
                >
                  <span>VIEW PROJECT BRIEF</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors"
                >
                  All Projects Directory →
                </button>
              </div>
            </div>

            {/* Scientific diagram / cutout representation */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#060912] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
                <span>INQUIRY TEMPLATE HUD</span>
                <span className="text-cyan-400 font-semibold">{featuredProject.code}</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="text-slate-500 font-mono text-[10px] uppercase">Research Question:</div>
                <div className="p-2.5 rounded bg-slate-900/90 text-slate-200 italic font-sans leading-relaxed border border-slate-800">
                  "{featuredProject.researchQuestion}"
                </div>
              </div>

              <div className="space-y-1.5 text-xs font-mono">
                <div className="text-slate-500 text-[10px] uppercase">Method Highlights:</div>
                <div className="text-slate-300 space-y-1">
                  <div>1. Query Galaxy Zoo consensus classification tables.</div>
                  <div>2. Generate multi-band (g, r, z) color composite FITS.</div>
                  <div>3. Measure radial surface brightness asymmetry.</div>
                </div>
              </div>

              <div className="text-[10px] font-mono text-slate-500 border-t border-slate-800 pt-2">
                Integrity Note: Preliminary pilot. No unverified astronomical discoveries claimed.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-indigo-950/40 border border-cyan-800/50 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">
              JOIN THE NETWORK
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-slate-100">
              Ready to investigate the cosmos?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Whether you are experienced with Python or taking your first steps in astronomy, AstroNexus provides structured research opportunities for motivated students.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              id="cta-apply-btn"
              onClick={() => onNavigate('join')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-display font-bold text-sm tracking-wide shadow-lg shadow-cyan-950 flex items-center gap-2"
            >
              <span>APPLY TO JOIN ASTRONEXUS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-5 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-display hover:bg-slate-800 transition-colors"
            >
              Read About Our Origin
            </button>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectModal 
        project={activeModalProject} 
        onClose={() => setActiveModalProject(null)} 
      />

    </div>
  );
};
