import React, { useState } from 'react';
import { ResearchCategory, Project } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { AstroDataSandbox } from '../components/AstroDataSandbox';
import { ProjectModal } from '../components/ProjectModal';
import { 
  FileCode2, 
  Database, 
  ExternalLink, 
  Search, 
  Terminal, 
  Sparkles, 
  Layers, 
  BookOpen, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const ResearchHubPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ResearchCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ResearchCategory[] = [
    'ALL',
    'GALAXIES',
    'COSMOLOGY',
    'EXOPLANETS',
    'STELLAR ASTRONOMY',
    'TRANSIENTS',
    'ASTROPHYSICS',
    'DATA SCIENCE'
  ];

  const datasets = [
    {
      name: 'SDSS SkyServer DR17',
      desc: 'Over 3 million optical spectra and calibrated photometric multi-band imaging of galaxies, stars, and quasars.',
      url: 'https://skyserver.sdss.org/',
      provider: 'Sloan Digital Sky Survey'
    },
    {
      name: 'NASA MAST Archive',
      desc: 'Space telescope time-series photometry and spectra from Hubble, JWST, Kepler, and TESS missions.',
      url: 'https://mast.stsci.edu/',
      provider: 'STScI / NASA'
    },
    {
      name: 'ESA Gaia Archive (DR3)',
      desc: 'High-precision astrometry, 6D phase space velocities, and astrophysical parameters for 1.8 billion stars.',
      url: 'https://gea.esac.esa.int/archive/',
      provider: 'European Space Agency'
    },
    {
      name: 'NASA/IPAC Extragalactic Database (NED)',
      desc: 'Comprehensive multi-wavelength database for extragalactic objects, redshifts, and spectral energy distributions.',
      url: 'https://ned.ipac.caltech.edu/',
      provider: 'Caltech / NASA'
    }
  ];

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    const matchCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.dataset.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
          <FileCode2 className="w-3.5 h-3.5" />
          <span>RESEARCH ARCHIVE & DATA LAB</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
          RESEARCH HUB
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          A growing archive of student-led investigations, astronomical datasets, research notes, visualizations, and scientific computational resources.
        </p>
      </div>

      {/* 2. Interactive Astro Data Lab Component */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
              COMPUTATIONAL TOOLS
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
              Astro Data Lab Sandbox
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Astropy / Lightkurve / Scientific Python
          </span>
        </div>

        <AstroDataSandbox />
      </section>

      {/* 3. Research Archive Directory with Filters */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
              CATALOG OF INVESTIGATIONS
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
              Active & Planned Investigations
            </h2>
          </div>

          <div className="w-full md:w-72">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search archive..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#080d19] border border-slate-700/80 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-950'
                  : 'bg-[#080d19] text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Archive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => (
            <div 
              key={proj.id}
              className="p-6 rounded-2xl bg-[#080d19] border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/50">
                    {proj.code}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold bg-slate-800 text-slate-300">
                    {proj.status}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase">
                    {proj.category}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">
                    {proj.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {proj.summary}
                </p>

                <div className="p-2.5 rounded-lg bg-[#060912] border border-slate-800/80 text-xs font-mono text-slate-400 space-y-1">
                  <div className="truncate">
                    <span className="text-slate-600">Dataset: </span>
                    <span className="text-slate-300">{proj.dataset}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Team: {proj.teamSize}</span>
                    <span>Updated: {proj.lastUpdated}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500">
                  Open Student Research Note
                </span>
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 text-cyan-300 text-xs font-mono flex items-center gap-1.5 border border-cyan-800/50"
                >
                  <span>Open Full Inquiry</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Open Astronomical Data Archives Catalog */}
      <section className="space-y-6 border-t border-slate-800 pt-12">
        <div>
          <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider block">
            PUBLIC DATA ECOSYSTEM
          </span>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
            Primary Astronomical Data Sources
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            AstroNexus projects operate strictly on publicly accessible scientific datasets and survey archives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {datasets.map((d, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-[#080d19] border border-slate-800/80 hover:border-cyan-500/40 transition-colors flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-cyan-400 font-semibold uppercase">
                    {d.provider}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-100">
                  {d.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {d.desc}
                </p>
              </div>

              <a
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 pt-2"
              >
                <span>Visit Official Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

    </div>
  );
};
