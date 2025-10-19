/**
 * Main App Component - Dark Purple Theme
 */

import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import ProjectList from './components/ProjectList';
import KanbanBoard from './components/KanbanBoard';
import { AlertCircle, CheckCircle } from 'lucide-react';
import './App.css';

const AppContent = () => {
  const { loading, error, success } = useAppContext();
  
  return (
    <div className="app">
      {/* App Header */}
      <div className="app-header">
        <h1>Project & Task Management System</h1>
        <p className="subtitle">Organize, Track, and Deliver with AI-Powered Intelligence</p>
      </div>
      
      {/* Global Messages */}
      <div className="message-container">
        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="success-message">
            <CheckCircle size={20} />
            <span>{success}</span>
          </div>
        )}
      </div>
      
      {/* Main Content */}
      <div className="app-content">
        <div className="layout">
          {/* Left Sidebar - Projects */}
          <div className="sidebar">
            <ProjectList />
          </div>
          
          {/* Main Area - Kanban Board */}
          <div className="main-content">
            <KanbanBoard />
          </div>
        </div>
      </div>
      
      {/* Global Loading Overlay */}
      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;