import React, { useState, useEffect } from 'react';
import { createProject, updateProject } from '../services/api';
import { useAppContext } from '../context/AppContext';
import { X, FolderPlus, Plus, Trash2 } from 'lucide-react';
import '../styles/ProjectForm.css';

const ProjectForm = ({ project, onClose }) => {
  const { showError, showSuccess } = useAppContext();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    columns: ['To Do', 'In Progress', 'Done']
  });
  
  const [columnInput, setColumnInput] = useState('');

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description || '',
        columns: project.columns || ['To Do', 'In Progress', 'Done']
      });
    }
  }, [project]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleAddColumn = () => {
    const trimmedInput = columnInput.trim();
    
    if (!trimmedInput) {
      return;
    }
    
    if (formData.columns.includes(trimmedInput)) {
      showError('Column already exists');
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      columns: [...prev.columns, trimmedInput]
    }));
    setColumnInput('');
  };
  
  const handleRemoveColumn = (columnToRemove) => {
    if (formData.columns.length <= 1) {
      showError('At least one column is required');
      return;
    }
    setFormData(prev => ({
      ...prev,
      columns: prev.columns.filter(col => col !== columnToRemove)
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      showError('Project name is required');
      return;
    }
    
    if (formData.columns.length === 0) {
      showError('At least one column is required');
      return;
    }
    
    try {
      if (project) {
        await updateProject(project._id, formData);
        showSuccess('Project updated successfully');
      } else {
        await createProject(formData);
        showSuccess('Project created successfully');
      }
      onClose();
    } catch (error) {
      showError(project ? 'Failed to update project' : 'Failed to create project');
      console.error('Error saving project:', error);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  
  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal project-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <FolderPlus size={26} className="modal-icon" />
            <h2>{project ? 'Edit Project' : 'Create New Project'}</h2>
          </div>
          <button 
            className="close-btn" 
            onClick={onClose}
            type="button"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">
              Project Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Website Redesign, Mobile App Development"
              required
              autoFocus
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What's this project about? Add a brief description..."
              rows="4"
            />
          </div>
          
          <div className="form-group">
            <label>
              Kanban Columns <span className="required">*</span>
            </label>
            <p className="helper-text">
              Define your workflow stages. You can add custom columns.
            </p>
            
            <div className="columns-input-group">
              <input
                type="text"
                value={columnInput}
                onChange={(e) => setColumnInput(e.target.value)}
                placeholder="Add column name (e.g., Review, Testing)"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddColumn();
                  }
                }}
              />
              <button 
                type="button"
                className="btn-add-column"
                onClick={handleAddColumn}
              >
                <Plus size={18} />
                Add
              </button>
            </div>
            
            <div className="columns-list">
              {formData.columns.map((column, index) => (
                <div key={index} className="column-tag">
                  <span className="column-name">{column}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveColumn(column)}
                    className="remove-column-btn"
                    title="Remove column"
                    aria-label={`Remove ${column} column`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              {project ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;