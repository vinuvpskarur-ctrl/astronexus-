import React, { useState } from 'react';
import { Project, ResearchCategory, ProjectStatus } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { ProjectModal } from '../components/ProjectModal';
import { 
  FolderGit2, 
  Search, 
  Filter, 
  ExternalLink, 
  ArrowRight, 
  ShieldCheck, 
  Compass, 
  Database,
  Users,
  Activity,
  Layers
} from 'lucide-react';

interface ProjectsPageProps {
  onSelectProject?: (project: Project) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<ResearchCategory>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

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

  const statuses = ['ALL', 'PILOT', 'PLANNED', 'ACTIVE'];

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    const matchesCategory = selectedCategory === 'ALL' || proj.category === selectedCategory;
    const matchesStatus = selectedStatus === 'ALL' || proj.status === selectedStatus;
    const matchesSearch = 
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.dataset.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: ProjectStatus) => {
    switch (status) {
      case 'PILOT':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/60';
      case 'ACTIVE':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';
      case 'PLANNED':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-800/60';
      default:
        return 'bg-slate-900 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>STUDENT INVESTIGATION DIRECTORY</span>
        </div>
        
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
          Projects & Investigations
        </h1>
        
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Structured student research initiatives utilizing open astronomical catalogs, space telescope archives, and citizen-science datasets.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-4 p-4 sm:p-6 rounded-2xl bg-[#080d19] border border-slate-800 shadow-xl">
        
        {/* Search input and Status filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects by code, keyword, or dataset (e.g., ANX-001, TESS, Galaxy Zoo)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#05080f] border border-slate-700/80 text-xs sm:text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400 shrink-0">Status:</span>
            <div className="flex items-center gap-1 bg-[#05080f] p-1 rounded-xl border border-slate-800">
              {statuses.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${
                    selectedStatus === st
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-2 border-t border-slate-800/80">
          <span className="text-xs font-mono text-slate-500 mr-2 shrink-0">Domain:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-2xl bg-[#080d19] border border-slate-800/90 hover:border-cyan-500/50 hover:bg-[#0a1122] transition-all flex flex-col justify-between space-y-5 shadow-lg group"
            >
              <div className="space-y-4">
                
                {/* Card Top Ribbon */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono text-xs font-bold border border-cyan-800/50">
                      {project.code}
                    </span>
                    <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border uppercase ${getStatusBadge(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  <span className="text-xs font-mono text-slate-500">
                    {project.lastUpdated}
                  </span>
                </div>

                {/* Title and Subtitle */}
                <div>
                  <span className="text-[11px] font-mono text-cyan-400/80 uppercase tracking-wider block">
                    {project.category} • {project.subcategory}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white mt-1 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Research Question */}
                <div className="p-3 rounded-xl bg-[#05080f] border border-slate-800/80 space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase flex items-center gap-1">
                    <Compass className="w-3 h-3 text-cyan-400" />
                    Inquiry Question:
                  </span>
                  <p className="text-xs text-slate-300 italic font-sans line-clamp-2">
                    "{project.researchQuestion}"
                  </p>
                </div>

                {/* Metadata details */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-400 pt-1">
                  <div className="truncate">
                    <span className="text-slate-600 block text-[10px]">DATASET:</span>
                    <span className="text-slate-300 truncate">{project.dataset}</span>
                  </div>
                  <div>
                    <span className="text-slate-600 block text-[10px]">TEAM:</span>
                    <span className="text-slate-300">{project.teamSize}</span>
                  </div>
                </div>

              </div>

              {/* Bottom Card Action */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-500">
                  AstroNexus Scientific Template
                </span>
                <button
                  id={`open-project-${project.code.toLowerCase()}-btn`}
                  onClick={() => setActiveProject(project)}
                  className="px-4 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900/90 text-cyan-300 border border-cyan-800/50 text-xs font-mono font-medium flex items-center gap-2 transition-colors"
                >
                  <span>View Project Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 p-8 rounded-2xl bg-[#080d19] border border-slate-800 space-y-3">
          <FolderGit2 className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="font-display font-semibold text-lg text-slate-300">
            No projects matched your criteria
          </h3>
          <p className="text-xs text-slate-500">
            Try resetting your domain filter or search terms.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('ALL');
              setSelectedStatus('ALL');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono hover:bg-slate-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Scientific Project Template Modal */}
      <ProjectModal 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
      />

    </div>
  );
};
