/**
 * Task Form Component - Enhanced Centered Popup Modal
 */

import React, { useState, useEffect } from 'react';
import { createTask, updateTask } from '../services/api';
import { useAppContext } from '../context/AppContext';
import { X, CheckSquare, FileText } from 'lucide-react';
import '../styles/TaskForm.css';

const TaskForm = ({ task, projectId, initialStatus, onClose }) => {
  const { showError, showSuccess } = useAppContext();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: initialStatus || 'To Do'
  });
  
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status
      });
    }
  }, [task]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Close modal on Escape key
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
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      showError('Task title is required');
      return;
    }
    
    try {
      if (task) {
        await updateTask(task._id, formData);
        showSuccess('Task updated successfully');
      } else {
        await createTask({
          ...formData,
          projectId
        });
        showSuccess('Task created successfully');
      }
      onClose();
    } catch (error) {
      showError(task ? 'Failed to update task' : 'Failed to create task');
      console.error('Error saving task:', error);
    }
  };

  // Close modal when clicking on overlay
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  
  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title">
            <CheckSquare size={26} className="modal-icon" />
            <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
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
        
        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          {/* Task Title */}
          <div className="form-group">
            <label htmlFor="title">
              Task Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Design landing page, Fix login bug..."
              required
              autoFocus
            />
          </div>
          
          {/* Task Description */}
          <div className="form-group">
            <label htmlFor="description">
              <FileText size={18} className="label-icon" />
              Description
            </label>
            <p className="helper-text">
              Provide detailed information about the task, requirements, or acceptance criteria.
            </p>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details about this task..."
              rows="5"
            />
          </div>
          
          {/* Task Status (show current status when editing) */}
          {task && (
            <div className="form-group">
              <label>Current Status</label>
              <div className="status-badge">
                <span className="status-indicator"></span>
                {formData.status}
              </div>
              <p className="helper-text">
                Move tasks between columns using drag & drop on the board
              </p>
            </div>
          )}
          
          {/* Form Actions */}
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
              {task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;