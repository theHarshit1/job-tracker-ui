import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import Analytics from './components/Analytics';
import ApplicationDetails from './components/ApplicationDetails';
import { mockApplications } from './data/mockData';

function App() {
  const [applications, setApplications] = useState(mockApplications);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedApp, setSelectedApp] = useState(null);

  const handleSelectApplication = (app) => {
    setSelectedApp(app);
    setCurrentView('details');
  };

  const handleUpdateApplication = (updatedApp) => {
    setApplications(prev =>
      prev.map(app => (app.id === updatedApp.id ? updatedApp : app))
    );
    setSelectedApp(updatedApp);
  };

  const handleAddApplication = (newApp) => {
    const app = {
      ...newApp,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setApplications(prev => [app, ...prev]);
    setCurrentView('dashboard');
  };

  const handleDeleteApplication = (appId) => {
    setApplications(prev => prev.filter(app => app.id !== appId));
    setSelectedApp(null);
    setCurrentView('dashboard');
  };

  return (
    <div className="App">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="app-main">
        {currentView === 'dashboard' && (
          <Dashboard
            applications={applications}
            onSelectApplication={handleSelectApplication}
            onAddApplication={handleAddApplication}
          />
        )}
        {currentView === 'kanban' && (
          <KanbanBoard
            applications={applications}
            onSelectApplication={handleSelectApplication}
            onUpdateApplication={handleUpdateApplication}
          />
        )}
        {currentView === 'analytics' && (
          <Analytics applications={applications} />
        )}
        {currentView === 'details' && selectedApp && (
          <ApplicationDetails
            application={selectedApp}
            onUpdate={handleUpdateApplication}
            onDelete={handleDeleteApplication}
            onBack={() => setCurrentView('dashboard')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
