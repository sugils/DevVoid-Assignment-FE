/**
 * Task Card Component - Glassmorphism Design
 */

import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { deleteTask } from '../services/api';
import { useAppContext } from '../context/AppContext';
import { Calendar, Trash2, GripVertical } from 'lucide-react';
import '../styles/TaskCard.css';

const TaskCard = ({ task, index, onEdit, onDelete }) => {
  const { showError, showSuccess } = useAppContext();
  
  const handleDelete = async (e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    
    try {
      await deleteTask(task._id);
      showSuccess('Task deleted successfully');
      onDelete();
    } catch (error) {
      showError('Failed to delete task');
      console.error('Error deleting task:', error);
    }
  };
  
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          onClick={onEdit}
        >
          {/* Drag Handle */}
          <div className="task-drag-handle" {...provided.dragHandleProps}>
            <GripVertical size={16} />
          </div>
          
          {/* Task Header */}
          <div className="task-card-header">
            <h4>{task.title}</h4>
            <button
              className="task-delete-btn"
              onClick={handleDelete}
              title="Delete Task"
            >
              <Trash2 size={16} />
            </button>
          </div>
          
          {/* Task Description */}
          {task.description && (
            <p className="task-description">
              {task.description.length > 120
                ? `${task.description.substring(0, 120)}...`
                : task.description}
            </p>
          )}
          
          {/* Task Footer */}
          <div className="task-footer">
            <div className="task-date">
              <Calendar size={14} />
              <span>{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;