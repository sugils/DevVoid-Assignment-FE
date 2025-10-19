/**
 * Project List Component - Glassmorphism Design
 */

import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { getAllProjects, deleteProject } from '../services/api';
import ProjectForm from './ProjectForm';
import { Plus, FolderKanban, Calendar, Layers, Edit2, Trash2 } from 'lucide-react';
import '../styles/ProjectList.css';

const ProjectList = () => {
  const { 
    projects, 
    setProjects, 
    selectedProject, 
    setSelectedProject,
    showError,
    showSuccess,
    setLoading 
  } = useAppContext();
  
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  
  useEffect(() => {
    fetchProjects();
  }, []);
  
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await getAllProjects();
      setProjects(response.data);
    } catch (error) {
      showError('Failed to fetch projects');
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };
  
  const handleDeleteProject = async (projectId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this project? All tasks will be deleted.')) {
      return;
    }
    
    try {
      setLoading(true);
      await deleteProject(projectId);
      showSuccess('Project deleted successfully');
      
      if (selectedProject?._id === projectId) {
        setSelectedProject(null);
      }
      
      fetchProjects();
    } catch (error) {
      showError('Failed to delete project');
      console.error('Error deleting project:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleEditProject = (project, e) => {
    e.stopPropagation();
    setEditingProject(project);
    setShowForm(true);
  };
  
  const handleFormClose = () => {
    setShowForm(false);
    setEditingProject(null);
    fetchProjects();
  };
  
  return (
    <div className="project-list-container">
      <div className="project-list-header">
        <div className="header-content">
          <FolderKanban size={24} className="header-icon" />
          <h2>Projects</h2>
        </div>
        <button 
          className="btn-new-project"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          New
        </button>
      </div>
      
      {projects.length === 0 ? (
        <div className="empty-state">
          <FolderKanban size={64} className="empty-icon" />
          <h3>No projects yet</h3>
          <p>Create your first project to get started with task management</p>
          <button 
            className="btn-create-first"
            onClick={() => setShowForm(true)}
          >
            <Plus size={20} />
            Create Project
          </button>
        </div>
      ) : (
        <div className="projects-list">
          {projects.map((project) => (
            <div
              key={project._id}
              className={`project-card ${
                selectedProject?._id === project._id ? 'selected' : ''
              }`}
              onClick={() => handleSelectProject(project)}
            >
              <div className="project-card-header">
                <div className="project-icon">
                  <FolderKanban size={20} />
                </div>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p className="project-description">
                    {project.description || 'No description'}
                  </p>
                </div>
              </div>
              
              <div className="project-meta">
                <div className="meta-item">
                  <Calendar size={14} />
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="meta-item">
                  <Layers size={14} />
                  <span>{project.columns.length} columns</span>
                </div>
              </div>
              
              <div className="project-actions">
                <button
                  className="icon-btn edit-btn"
                  onClick={(e) => handleEditProject(project, e)}
                  title="Edit Project"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  className="icon-btn delete-btn"
                  onClick={(e) => handleDeleteProject(project._id, e)}
                  title="Delete Project"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {showForm && (
        <ProjectForm 
          project={editingProject}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
};

export default ProjectList;