
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DataGrid from './components/DataGrid';
import QueryConsole from './components/QueryConsole';
import SchemaDesigner from './components/SchemaDesigner';
import Settings from './components/Settings';
import Docs from './components/Docs';
import Logs from './components/Logs';
import Team from './components/Team';
import Onboarding from './components/Onboarding';
import { ViewMode, Table } from './types';
import { db } from './services/localDb';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [tables, setTables] = useState<Table[]>([]);
  const [showOnboarding, setShowOnboarding] = useState(true);

  // Initial load
  useEffect(() => {
    // Check if user has completed onboarding
    const hasCompleted = localStorage.getItem('nexus_onboarding_complete');
    if (hasCompleted) {
        setShowOnboarding(false);
    }
    refreshData();
  }, []);

  const handleOnboardingComplete = () => {
      localStorage.setItem('nexus_onboarding_complete', 'true');
      setShowOnboarding(false);
  };

  const refreshData = () => {
    setTables([...db.getTables()]); 
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard tables={tables} />;
      case 'tables':
        return <DataGrid tables={tables} onRefresh={refreshData} />;
      case 'query':
        return <QueryConsole tables={tables} />;
      case 'schema':
        return <SchemaDesigner tables={tables} />;
      case 'logs':
        return <Logs />;
      case 'team':
        return <Team />;
      case 'docs':
        return <Docs />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard tables={tables} />;
    }
  };

  if (showOnboarding) {
      return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex h-screen bg-black text-white font-sans selection:bg-white selection:text-black animate-fade-in">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 overflow-hidden relative">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
