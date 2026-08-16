import React, { useCallback, useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import Analytics from './components/Analytics';
import ApplicationDetails from './components/ApplicationDetails';
import { jobTrackerApi } from './services/jobTrackerApi';

function App() {
  const [applications, setApplications] = useState([]);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedApp, setSelectedApp] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const loadApplications = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const jobs = await jobTrackerApi.getJobs();
      setApplications(jobs);
    } catch (err) {
      setError(err.message || 'Unable to load job applications.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleSelectApplication = async (app) => {
    setSelectedApp(app);
    setCurrentView('details');
    setError('');

    try {
      const details = await jobTrackerApi.getJobDetails(app.id);
      setSelectedApp(details);
      setApplications(prev =>
        prev.map(item => (item.id === details.id ? { ...item, ...details } : item))
      );
    } catch (err) {
      setError(err.message || 'Unable to load application details.');
    }
  };

  const handleUpdateApplication = async (updatedApp) => {
    setIsSaving(true);
    setError('');

    try {
      const savedApp = await jobTrackerApi.updateApplication(updatedApp);
      setApplications(prev =>
        prev.map(app => (app.id === savedApp.id ? savedApp : app))
      );
      setSelectedApp(savedApp);
      return savedApp;
    } catch (err) {
      setError(err.message || 'Unable to update application.');
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddApplication = async (newApp) => {
    setIsSaving(true);
    setError('');

    try {
      const app = await jobTrackerApi.createApplication(newApp);
      setApplications(prev => [app, ...prev]);
      setCurrentView('dashboard');
      return app;
    } catch (err) {
      setError(err.message || 'Unable to add application.');
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteApplication = async (appId) => {
    setIsSaving(true);
    setError('');

    try {
      await jobTrackerApi.deleteApplication(appId);
      setApplications(prev => prev.filter(app => app.id !== appId));
      setSelectedApp(null);
      setCurrentView('dashboard');
    } catch (err) {
      setError(err.message || 'Unable to delete application.');
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="App">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="app-main">
        {error && (
          <div className="app-error" role="alert">
            {error}
          </div>
        )}
        {currentView === 'dashboard' && (
          <Dashboard
            applications={applications}
            onSelectApplication={handleSelectApplication}
            onAddApplication={handleAddApplication}
            isLoading={isLoading}
            isSaving={isSaving}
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
            isSaving={isSaving}
          />
        )}
      </main>
    </div>
  );
}

export default App;
