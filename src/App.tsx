import React, { useState } from 'react';
import { PageType, Project } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResearchHubPage } from './pages/ResearchHubPage';
import { CitizenSciencePage } from './pages/CitizenSciencePage';
import { PaperLabPage } from './pages/PaperLabPage';
import { CommunityPage } from './pages/CommunityPage';
import { JoinPage } from './pages/JoinPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<Project | null>(null);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProjectForDetail(project);
    setCurrentPage('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onSelectProject={handleSelectProject} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsPage onSelectProject={handleSelectProject} />;
      case 'research':
        return <ResearchHubPage />;
      case 'citizen-science':
        return <CitizenSciencePage onNavigate={handleNavigate} />;
      case 'paper-lab':
        return <PaperLabPage onNavigate={handleNavigate} />;
      case 'community':
        return <CommunityPage onNavigate={handleNavigate} />;
      case 'join':
        return <JoinPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} onSelectProject={handleSelectProject} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06080e] text-slate-100 selection:bg-cyan-500/25 selection:text-cyan-200 scientific-grid">
      
      {/* Global Navigation Bar */}
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
      />

      {/* Main Page Body with top offset for fixed navbar */}
      <main className="flex-grow pt-20 sm:pt-24">
        {renderCurrentPage()}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
