import React, { useState } from 'react';
import { PageType, PaperReview } from '../types';
import { PAPERS_DATA } from '../data/papersData';
import { 
  BookOpen, 
  ExternalLink, 
  Search, 
  Sparkles, 
  Layers, 
  HelpCircle, 
  Database, 
  Activity, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp,
  MessageSquare,
  FileText
} from 'lucide-react';

interface PaperLabPageProps {
  onNavigate: (page: PageType) => void;
}

export const PaperLabPage: React.FC<PaperLabPageProps> = ({ onNavigate }) => {
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>('paper-001');

  const filteredPapers = PAPERS_DATA.filter((paper) => {
    const matchesLevel = selectedLevel === 'ALL' || paper.level === selectedLevel;
    const matchesSearch = 
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.field.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesLevel && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedPaperId(expandedPaperId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          <span>SCIENTIFIC LITERATURE READING GROUP</span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          READ THE RESEARCH.<br />
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            UNDERSTAND THE UNIVERSE.
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Reading original peer-reviewed astrophysical literature is the bridge between textbook physics and active science. In Paper Lab, student cohorts deconstruct landmark preprints into disciplined, structured sections.
        </p>
      </div>

      {/* 2. Copyright & Open Access Banner */}
      <div className="p-4 rounded-xl bg-[#080d19] border border-slate-800 text-xs text-slate-400 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-200">Open Access & Fair Academic Discussion:</strong> AstroNexus reviews public preprints from arXiv and open-access publications. We provide student analytical study notes and direct citations to original publisher repositories without reproducing copyrighted PDFs.
        </div>
      </div>

      {/* 3. Search & Level Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#080d19] border border-slate-800">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search paper breakdowns by keyword, topic, or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#05080f] border border-slate-700/80 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Level pills */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-xs font-mono text-slate-400 mr-1">Level:</span>
          {['ALL', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                selectedLevel === lvl
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

      </div>

      {/* 4. Structured Paper Reviews List */}
      <div className="space-y-6">
        {filteredPapers.map((paper) => {
          const isExpanded = expandedPaperId === paper.id;
          return (
            <div 
              key={paper.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isExpanded 
                  ? 'bg-[#080d19] border-cyan-800/60 shadow-2xl' 
                  : 'bg-[#080d19]/80 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              
              {/* Paper Card Header */}
              <div 
                onClick={() => toggleExpand(paper.id)}
                className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  
                  {/* Category ribbons */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/40">
                      {paper.field}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      Level: {paper.level}
                    </span>
                    <span className="text-slate-500">
                      Year: {paper.year}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                    {paper.title}
                  </h3>

                  <div className="text-xs font-mono text-slate-400">
                    Lead Authors: {paper.authors}
                  </div>

                  {/* Topic Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {paper.topics.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#060912] text-slate-300 text-[11px] font-mono border border-slate-800">
                        #{t}
                      </span>
                    ))}
                  </div>

                </div>

                <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                  <span className="text-xs font-mono text-cyan-400 flex items-center gap-1">
                    <span>{isExpanded ? 'Collapse' : 'Expand Analysis'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </div>
              </div>

              {/* 5 Structured Sections (Prompt Mandate) */}
              {isExpanded && (
                <div className="border-t border-slate-800 p-5 sm:p-8 space-y-6 bg-[#060a14] animate-in fade-in duration-150">
                  
                  {/* Executive Summary */}
                  <div className="p-4 rounded-xl bg-[#0a0f1e] border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
                      STUDENT READING GROUP SYNOPSIS
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {paper.summary}
                    </p>
                  </div>

                  {/* 1. What the researchers asked */}
                  <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-800/40 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-300 uppercase">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span>1. What the researchers asked (Research Question)</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                      "{paper.researchQuestion}"
                    </p>
                  </div>

                  {/* 2. What data they used */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-indigo-300 uppercase">
                      <Database className="w-4 h-4 text-indigo-400" />
                      <span>2. What data they used (Observational & Archival Datasets)</span>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#080d19] border border-slate-800 text-xs sm:text-sm text-slate-300 font-mono">
                      {paper.dataUsed}
                    </div>
                  </div>

                  {/* 3. How they analyzed it */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-300 uppercase">
                      <Layers className="w-4 h-4 text-emerald-400" />
                      <span>3. How they analyzed it (Methodology & Computational Pipeline)</span>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#080d19] border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {paper.analysisMethod}
                    </div>
                  </div>

                  {/* 4. What they found */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-300 uppercase">
                      <Activity className="w-4 h-4 text-amber-400" />
                      <span>4. What they found (Empirical Results)</span>
                    </div>
                    <div className="p-3.5 rounded-lg bg-amber-950/20 border border-amber-800/40 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {paper.findings}
                    </div>
                  </div>

                  {/* 5. What remains uncertain */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-rose-300 uppercase">
                      <AlertCircle className="w-4 h-4 text-rose-400" />
                      <span>5. What remains uncertain (Systematics & Open Questions)</span>
                    </div>
                    <div className="p-3.5 rounded-lg bg-rose-950/20 border border-rose-800/40 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {paper.uncertainties}
                    </div>
                  </div>

                  {/* External Links & Discussion */}
                  <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Paper Lab Cohort Notes: {paper.discussionNotesCount} insights logged</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {paper.arxivUrl && (
                        <a
                          href={paper.arxivUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-mono inline-flex items-center gap-1.5 transition-colors border border-slate-700"
                        >
                          <span>Open arXiv Preprint</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
