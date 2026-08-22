import React from 'react';
import { PageType } from '../types';
import { 
  ShieldCheck, 
  Orbit, 
  Sparkles, 
  Users, 
  Compass, 
  BookOpen, 
  Heart, 
  CheckCircle2, 
  ArrowRight,
  HelpCircle,
  FileCheck2,
  Lock,
  Globe2
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const values = [
    {
      title: 'Scientific Integrity',
      desc: 'We prioritize truthful methodology, clear reporting of uncertainties, and honest representation of student work over inflated marketing claims.',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />
    },
    {
      title: 'Curiosity',
      desc: 'Science starts with asking fundamental questions about how the universe operates—from the nature of black holes to stellar variability.',
      icon: <Sparkles className="w-5 h-5 text-indigo-400" />
    },
    {
      title: 'Collaboration',
      desc: 'Astronomical breakthroughs are rarely solitary. We work in cross-border student teams across diverse backgrounds and skill levels.',
      icon: <Users className="w-5 h-5 text-blue-400" />
    },
    {
      title: 'Open Knowledge',
      desc: 'We utilize public archives, open-source Python tools (Astropy, SciPy, Lightkurve), and open-access scientific literature.',
      icon: <Globe2 className="w-5 h-5 text-emerald-400" />
    },
    {
      title: 'Evidence Over Hype',
      desc: 'We test claims against empirical data and never fabricate discovery announcements or exaggerated breakthroughs.',
      icon: <FileCheck2 className="w-5 h-5 text-amber-400" />
    },
    {
      title: 'Responsible Discovery',
      desc: 'All findings undergo internal sanity checks and adhere to standard astronomical error analysis before dissemination.',
      icon: <Compass className="w-5 h-5 text-violet-400" />
    },
    {
      title: 'Respect for Contributors',
      desc: 'Every student investigator, coder, reviewer, and writer receives transparent attribution for their contributions.',
      icon: <Heart className="w-5 h-5 text-rose-400" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
      
      {/* 1. Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
          <span>ABOUT ASTRONEXUS</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          BUILT BY STUDENTS.<br />
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            INSPIRED BY THE COSMOS.
          </span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          AstroNexus is a student-led global initiative created to make astronomy research, citizen science, and scientific collaboration accessible to motivated young people around the world before university.
        </p>
      </div>

      {/* 2. Mandatory Scientific Honesty & Affiliation Disclosure */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#080e1e] border-2 border-cyan-900/60 shadow-xl space-y-3">
        <div className="flex items-center gap-2.5 text-cyan-400 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-5 h-5 text-cyan-400" />
          <span>OFFICIAL STATUS & AFFILIATION DISCLOSURE</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
          "AstroNexus is currently an independent student-led initiative and is not affiliated with NASA, ESA, a university, or any government organization unless explicitly stated."
        </p>
        <div className="text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800 flex flex-wrap gap-4">
          <span>• Independent Student Project</span>
          <span>• Non-Commercial Educational Community</span>
          <span>• Open Astronomical Data Usage</span>
        </div>
      </div>

      {/* 3. Founder & Origin Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            ORIGIN & FOUNDATION
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            The Spark Behind AstroNexus
          </h2>
          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              AstroNexus was founded in 2026 by a student with an enduring passion for observational astronomy, theoretical astrophysics, citizen science, and computational research.
            </p>
            <p>
              The initiative began with a straightforward conviction: <strong>motivated students shouldn't have to wait until university or postgraduate school to start exploring real scientific questions.</strong>
            </p>
            <p>
              With petabytes of public data streaming from missions like the James Webb Space Telescope (JWST), TESS, Gaia, the Sloan Digital Sky Survey (SDSS), and Zooniverse, high-schoolers with curious minds and laptops can make meaningful educational investigations today.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-bold text-xs flex items-center gap-2 shadow-md shadow-cyan-950 transition-all"
            >
              <span>JOIN OUR FOUNDING COHORTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Founder Spotlight Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#080d19] border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/30 via-indigo-500/30 to-purple-500/30 border border-cyan-500/40 flex items-center justify-center font-display font-bold text-xl text-cyan-300">
              VS
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Vikas V S
              </h3>
              <div className="text-xs font-mono text-cyan-400">
                Founder & Student Research Lead
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                Initiated 2026
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-300 leading-relaxed space-y-2">
            <p>
              "Our mission is not about claiming fake discoveries or pretending to be a professional space agency. It is about empowering curious teenagers and undergraduates to develop real scientific literacy, learn computational tools, and form disciplined research habits."
            </p>
          </div>

          <div className="p-3 rounded-lg bg-[#060912] border border-slate-800 text-[11px] font-mono text-slate-400">
            Focus Areas: Galaxy Morphology, Time-Domain Photometry & Open Astronomical Education.
          </div>
        </div>
      </section>

      {/* 4. Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Mission */}
        <div className="p-8 rounded-2xl bg-[#080e1c] border border-slate-800 space-y-3">
          <div className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
            <Compass className="w-4 h-4" />
            <span>OUR MISSION</span>
          </div>
          <h3 className="font-display font-bold text-xl text-white">
            Structured Pathways to Real Science
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Connect ambitious students worldwide with real astronomy through citizen science, open astronomical data, research collaboration, scientific education, and responsible discovery.
          </p>
        </div>

        {/* Vision */}
        <div className="p-8 rounded-2xl bg-[#080e1c] border border-slate-800 space-y-3">
          <div className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>OUR VISION</span>
          </div>
          <h3 className="font-display font-bold text-xl text-white">
            A Global Student Research Culture
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Create a global environment where motivated students can begin participating in meaningful astronomy and astrophysics research before entering university.
          </p>
        </div>

      </section>

      {/* 5. Core Values */}
      <section className="space-y-8">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            ETHICAL FOUNDATION
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
            Our Core Values
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mt-1">
            The scientific culture and standards that guide every project, paper review, and student collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-[#080d19] border border-slate-800/90 space-y-3 hover:border-slate-700 transition-colors"
            >
              <div className="p-2.5 w-fit rounded-xl bg-slate-900 border border-slate-800">
                {v.icon}
              </div>
              <h3 className="font-display font-bold text-base text-slate-100">
                {v.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Scientific Integrity FAQ */}
      <section className="p-8 sm:p-10 rounded-3xl bg-[#060a14] border border-slate-800 space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            TRANSPARENCY
          </span>
          <h2 className="font-display font-bold text-2xl text-white mt-1">
            Scientific Integrity & Scope Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-300">
          <div className="space-y-2 p-4 rounded-xl bg-[#090e1c] border border-slate-800/80">
            <h4 className="font-display font-semibold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>Are AstroNexus projects peer-reviewed papers?</span>
            </h4>
            <p className="text-slate-400 leading-relaxed">
              Most projects begin as educational inquiries, technical briefs, and Jupyter notebooks. While we aim for scientific rigor, we do not claim to publish peer-reviewed papers unless an investigation meets independent academic verification standards.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-xl bg-[#090e1c] border border-slate-800/80">
            <h4 className="font-display font-semibold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>Who can join AstroNexus?</span>
            </h4>
            <p className="text-slate-400 leading-relaxed">
              We welcome high-school, secondary school, and early undergraduate students across the globe. No prior advanced programming experience is required for citizen science and introductory paper reading tracks.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
