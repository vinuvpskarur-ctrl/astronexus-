import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { 
  Orbit, 
  Menu, 
  X, 
  Sparkles, 
  BookOpen, 
  Radio, 
  Users, 
  FileCode2, 
  Info, 
  FolderGit2,
  ArrowRight,
  Compass
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Live UTC timer for scientific telemetry vibe
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toISOString().slice(11, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navItems: { id: PageType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Orbit className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'research', label: 'Research Hub', icon: <FileCode2 className="w-4 h-4" /> },
    { id: 'citizen-science', label: 'Citizen Science', icon: <Radio className="w-4 h-4" /> },
    { id: 'paper-lab', label: 'Paper Lab', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'community', label: 'Community', icon: <Users className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <Info className="w-4 h-4" /> }
  ];

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#06080e]/92 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-3' 
          : 'bg-transparent py-4 border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          id="nav-logo-btn"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center shadow-inner group-hover:border-cyan-400/60 transition-colors">
            <Orbit className="w-5 h-5 text-cyan-400 group-hover:rotate-45 transition-transform duration-500" />
            <div className="absolute -inset-0.5 bg-cyan-400/20 rounded-xl blur-sm -z-10 group-hover:bg-cyan-400/30 transition-colors" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-lg tracking-wider text-slate-100 group-hover:text-white transition-colors">
                ASTRO<span className="text-cyan-400">NEXUS</span>
              </span>
              <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 font-semibold tracking-wider">
                V1
              </span>
            </div>
            <span className="hidden sm:block text-[10px] text-slate-400 font-mono tracking-tight -mt-0.5">
              Student Astronomy Research
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#090d18]/70 border border-slate-800/80 px-2 py-1 rounded-full backdrop-blur-md">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-700/50 shadow-sm shadow-cyan-950'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right side CTA & Telemetry */}
        <div className="hidden sm:flex items-center gap-3">
          {utcTime && (
            <div className="hidden xl:flex items-center gap-1.5 font-mono text-[11px] text-slate-400 bg-[#0a0f1d] px-2.5 py-1 rounded-md border border-slate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>{utcTime}</span>
            </div>
          )}

          <button
            id="nav-join-cta-btn"
            onClick={() => handleNavClick('join')}
            className={`group px-4 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase font-mono transition-all duration-200 flex items-center gap-2 ${
              currentPage === 'join'
                ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-300'
                : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-md shadow-cyan-950/50'
            }`}
          >
            <span>Join AstroNexus</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            id="nav-join-mobile-cta"
            onClick={() => handleNavClick('join')}
            className="sm:hidden px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-cyan-500 text-slate-950"
          >
            Join
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 px-4 pt-2 pb-6 bg-[#070b14]/98 border-b border-slate-800 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                    isActive
                      ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-800/40'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-cyan-400' : 'text-slate-400'}>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-800/80">
              <button
                id="mobile-nav-join-btn"
                onClick={() => handleNavClick('join')}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-center text-sm font-mono uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Apply to Join Network</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
