import React from 'react';
import { PageType } from '../types';
import { Orbit, ExternalLink, ShieldCheck, Heart, Github, MessageSquare, Terminal } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060a] text-slate-400 text-xs">
      {/* Top Banner Notice: Scientific Honesty */}
      <div className="border-b border-slate-800/50 bg-[#070b14]/60 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-2 text-cyan-400/90">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold text-slate-300">SCIENTIFIC INTEGRITY PLEDGE:</span>
            <span className="text-slate-400">Independent student-led initiative. Zero fabricated metrics or faux affiliations.</span>
          </div>
          <div className="text-slate-500">
            INITIATED 2026 // OPEN SCIENCE
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Col 1 & 2: Organization info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 flex items-center justify-center">
                <Orbit className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="font-display font-bold text-base tracking-wider text-slate-100">
                ASTRO<span className="text-cyan-400">NEXUS</span>
              </span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              AstroNexus connects ambitious students worldwide with citizen science, open astronomical data, research collaboration, scientific education, and responsible discovery.
            </p>

            <div className="p-3 rounded-lg bg-[#080d1a] border border-slate-800/80 space-y-1">
              <div className="text-[11px] font-mono text-cyan-300 font-medium">
                FOUNDER & STUDENT RESEARCH LEAD
              </div>
              <div className="text-slate-200 text-xs font-semibold">
                Vikas V S
              </div>
              <div className="text-[11px] text-slate-400">
                Founded in 2026 to enable pre-university students to engage with real astrophysics.
              </div>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Network Pages
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-cyan-300 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-cyan-300 transition-colors">
                  Projects & Investigations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('research')} className="hover:text-cyan-300 transition-colors">
                  Research Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('citizen-science')} className="hover:text-cyan-300 transition-colors">
                  Citizen Science
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('paper-lab')} className="hover:text-cyan-300 transition-colors">
                  Paper Lab
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('community')} className="hover:text-cyan-300 transition-colors">
                  Community Tracks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-cyan-300 transition-colors">
                  About AstroNexus
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Open Astronomy Ecosystem */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Open Science Portals
            </h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://arxiv.org/archive/astro-ph" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>arXiv Astro-ph</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://ui.adsabs.harvard.edu/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>NASA ADS Abs</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.zooniverse.org" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Zooniverse Projects</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://www.astropy.org" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Astropy Project</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
              <li>
                <a 
                  href="https://mast.stsci.edu" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>MAST Space Archive</span>
                  <ExternalLink className="w-3 h-3 text-slate-600" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Join & Community */}
          <div>
            <h4 className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Participation
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
              Open to high-school and early undergraduate students passionate about physics, astronomy, data science, and scientific inquiry.
            </p>
            <button
              onClick={() => onNavigate('join')}
              className="w-full py-2 px-3 rounded-lg bg-cyan-950 border border-cyan-700/60 text-cyan-300 hover:bg-cyan-900/80 font-mono text-xs font-medium text-center transition-colors mb-3"
            >
              Apply to Join Network
            </button>
            <div className="text-[10px] text-slate-500">
              Parental / guardian consent is supported for pre-university minors.
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            © 2026 AstroNexus. An independent student-led research community.
          </div>
          <div className="flex items-center gap-4">
            <span>Evidence Over Hype</span>
            <span>•</span>
            <span>Open Astronomical Data</span>
            <span>•</span>
            <span>Responsible Discovery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
