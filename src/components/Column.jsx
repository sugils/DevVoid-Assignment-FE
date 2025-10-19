/**
 * Column Component - Glassmorphism Design
 */

import React from 'react';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';
import '../styles/Column.css';

const Column = ({ 
  columnName, 
  tasks, 
  onAddTask, 
  onEditTask, 
  onDeleteTask,
  provided,
  isDraggingOver 
}) => {
  const getColumnColor = (name) => {
    const colors = {
      'To Do': '#667eea',
      'In Progress': '#fbbf24',
      'Done': '#10b981',
      'Review': '#8b5cf6',
      'Testing': '#f59e0b',
      'Blocked': '#ef4444'
    };
    return colors[name] || '#667eea';
  };
  
  return (
    <div 
      className={`kanban-column ${isDraggingOver ? 'dragging-over' : ''}`}
      ref={provided.innerRef}
      {...provided.droppableProps}
    >
      {/* Column Header */}
      <div className="column-header" style={{ '--column-color': getColumnColor(columnName) }}>
        <div className="column-title">
          <span className="column-indicator"></span>
          <h3>{columnName}</h3>
        </div>
        <span className="task-count">{tasks.length}</span>
      </div>
      
      {/* Add Task Button */}
      <button 
        className="add-task-btn"
        onClick={onAddTask}
      >
        <Plus size={18} />
        Add Task
      </button>
      
      {/* Task Cards */}
      <div className="column-content">
        {tasks.length === 0 ? (
          <div className="column-empty">
            <p>No tasks yet</p>
            <span>Drag tasks here or click "Add Task"</span>
          </div>
        ) : (
          tasks.map((task, index) => (
            <TaskCard
              key={task._id}
              task={task}
              index={index}
              onEdit={() => onEditTask(task)}
              onDelete={onDeleteTask}
            />
          ))
        )}
        {provided.placeholder}
      </div>
    </div>
  );
};

export default Column;