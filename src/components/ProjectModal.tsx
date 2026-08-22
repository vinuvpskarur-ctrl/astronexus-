import React, { useState } from 'react';
import { Project } from '../types';
import { 
  X, 
  Layers, 
  Database, 
  Activity, 
  AlertTriangle, 
  BookOpen, 
  Compass, 
  Users, 
  ExternalLink, 
  Copy, 
  Check, 
  Download,
  FileText
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const handleCopyCitation = () => {
    const text = `AstroNexus Student Investigation [${project.code}]: "${project.title}". Status: ${project.status}. Dataset: ${project.dataset}. AstroNexus Research Network (2026).`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportBrief = () => {
    const content = `=====================================================
ASTRONEXUS STUDENT RESEARCH TEMPLATE & BRIEF
PROJECT CODE: ${project.code}
TITLE: ${project.title}
FIELD: ${project.category} (${project.subcategory})
STATUS: ${project.status}
LEAD: ${project.lead}
TEAM SIZE: ${project.teamSize}
DATASET: ${project.dataset}
LAST UPDATED: ${project.lastUpdated}
=====================================================

1. RESEARCH QUESTION:
${project.researchQuestion}

2. BACKGROUND:
${project.background}

3. DATA SOURCE:
${project.dataSource}

4. METHODOLOGY:
${project.methodology.map((m, i) => `  [0${i + 1}] ${m}`).join('\n')}

5. RESULTS / INITIAL OBSERVATIONS:
${project.initialObservations}

6. LIMITATIONS:
${project.limitations.map((l, i) => `  - ${l}`).join('\n')}

7. REFERENCES:
${project.references.map(r => `  - ${r.title} (${r.source})`).join('\n')}

8. NEXT STEPS:
${project.nextSteps.map((n, i) => `  [0${i + 1}] ${n}`).join('\n')}

9. CONTRIBUTORS:
${project.contributors.join(', ')}

=====================================================
AstroNexus is an independent student-led research network.
All investigations adhere to scientific integrity & open data standards.
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.code}_Scientific_Brief.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PILOT':
        return 'bg-amber-950/80 text-amber-300 border-amber-800/60';
      case 'ACTIVE':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60';
      case 'PLANNED':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-800/60';
      default:
        return 'bg-slate-900 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#070b14] border border-slate-700/80 rounded-2xl shadow-2xl overflow-y-auto flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="sticky top-0 z-20 bg-[#080e1d]/95 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60">
              {project.code}
            </span>
            <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border uppercase tracking-wider ${getStatusBadge(project.status)}`}>
              {project.status}
            </span>
            <span className="hidden sm:inline text-xs font-mono text-slate-400">
              {project.subcategory}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="export-brief-btn"
              onClick={handleExportBrief}
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-700"
              title="Download Scientific Brief text"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export Brief</span>
            </button>
            <button
              id="copy-citation-btn"
              onClick={handleCopyCitation}
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-700"
              title="Copy Citation"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Cite Project'}</span>
            </button>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body structured via the Scientific Project Template */}
        <div className="p-6 sm:p-8 space-y-8 text-slate-200">
          
          {/* Main Title & Metadata Header */}
          <div className="space-y-3 border-b border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-400">
              <span>{project.category}</span>
              <span>•</span>
              <span>Team: {project.teamSize}</span>
              <span>•</span>
              <span>Updated: {project.lastUpdated}</span>
              {project.coordinates && (
                <>
                  <span>•</span>
                  <span className="text-slate-400">Coords: {project.coordinates}</span>
                </>
              )}
            </div>
            
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              {project.title}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* 1. Research Question */}
          <div className="p-4 sm:p-5 rounded-xl bg-cyan-950/20 border border-cyan-800/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>1. Research Question</span>
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-100 italic">
              "{project.researchQuestion}"
            </p>
          </div>

          {/* 2. Background */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>2. Background & Theoretical Context</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.background}
            </p>
          </div>

          {/* 3. Data Source */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-400" />
              <span>3. Data Source & Survey Archives</span>
            </h3>
            <div className="p-3.5 rounded-lg bg-[#0a0f1d] border border-slate-800 text-xs sm:text-sm text-slate-300 font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span>{project.dataSource}</span>
              {project.datasetUrl && (
                <a 
                  href={project.datasetUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 text-xs underline font-sans shrink-0"
                >
                  <span>Access Open Catalog</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* 4. Methodology */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>4. Step-by-Step Methodology</span>
            </h3>
            <div className="space-y-2.5">
              {project.methodology.map((step, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#090e1c] border border-slate-800/80 flex items-start gap-3 text-xs sm:text-sm">
                  <span className="font-mono text-xs text-cyan-400 font-bold bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/50 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-slate-300 leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Results & Initial Observations */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>5. Results & Initial Observations</span>
            </h3>
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
              {project.initialObservations}
            </div>
          </div>

          {/* 6. Scientific Limitations */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>6. Limitations & Systematic Uncertainties</span>
            </h3>
            <ul className="space-y-2">
              {project.limitations.map((limitation, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-slate-400 flex items-start gap-2.5">
                  <span className="text-rose-400 font-mono mt-0.5">•</span>
                  <span>{limitation}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7. References */}
          <div className="space-y-2 border-t border-slate-800 pt-6">
            <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>7. Literature References</span>
            </h3>
            <div className="space-y-2">
              {project.references.map((ref, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-[#090d18] border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                  <div>
                    <span className="text-slate-200 font-medium">{ref.title}</span>
                    <span className="text-slate-500 font-mono block sm:inline sm:ml-2">({ref.source})</span>
                  </div>
                  {ref.link && (
                    <a 
                      href={ref.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 font-mono inline-flex items-center gap-1 shrink-0 text-[11px]"
                    >
                      <span>DOI / Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 8. Next Steps & 9. Contributors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-800 pt-6">
            
            {/* 8. Next Steps */}
            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                8. Next Steps & Roadmaps
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {project.nextSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-mono">→</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 9. Contributors & Team */}
            <div className="space-y-2">
              <h3 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>9. Project Contributors</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.contributors.map((contrib, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700">
                    {contrib}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 italic mt-2">
                Student investigations are educational initiatives. Outputs may include posters, notebooks, or student reports.
              </p>
            </div>

          </div>

        </div>

        {/* Footer actions */}
        <div className="sticky bottom-0 bg-[#080d19]/95 backdrop-blur-md border-t border-slate-800 px-6 py-4 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-500">
            AstroNexus Scientific Template v1.0
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-medium transition-colors"
          >
            Close Scientific View
          </button>
        </div>

      </div>

    </div>
  );
};
