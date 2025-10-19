/**
 * Kanban Board Component - Glassmorphism Design
 */

import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import { useAppContext } from '../context/AppContext';
import { getTasksByProject, moveTask } from '../services/api';
import Column from './Column';
import TaskForm from './TaskForm';
import AIAssistant from './AIAssistant';
import { Sparkles, LayoutGrid, ChevronRight, FileText, Layers } from 'lucide-react';
import '../styles/KanbanBoard.css';

const KanbanBoard = () => {
  const { 
    selectedProject, 
    tasks, 
    setTasks,
    showError,
    setLoading 
  } = useAppContext();
  
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [showAI, setShowAI] = useState(false);
  
  useEffect(() => {
    if (selectedProject) {
      fetchTasks();
    }
  }, [selectedProject]);
  
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasksByProject(selectedProject._id);
      setTasks(response.data);
    } catch (error) {
      showError('Failed to fetch tasks');
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    
    if (!destination) {
      return;
    }
    
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }
    
    try {
      await moveTask(draggableId, {
        status: destination.droppableId,
        order: destination.index
      });
      
      fetchTasks();
    } catch (error) {
      showError('Failed to move task');
      console.error('Error moving task:', error);
    }
  };
  
  const handleAddTask = (columnName) => {
    setSelectedColumn(columnName);
    setEditingTask(null);
    setShowTaskForm(true);
  };
  
  const handleEditTask = (task) => {
    setEditingTask(task);
    setSelectedColumn(task.status);
    setShowTaskForm(true);
  };
  
  const handleFormClose = () => {
    setShowTaskForm(false);
    setEditingTask(null);
    setSelectedColumn(null);
    fetchTasks();
  };
  
  const getTasksByColumn = (columnName) => {
    return tasks
      .filter(task => task.status === columnName)
      .sort((a, b) => a.order - b.order);
  };
  
  if (!selectedProject) {
    return (
      <div className="no-project-selected">
        <div className="empty-state-content">
          <LayoutGrid size={80} className="empty-icon" />
          <h2>Select a Project to Get Started</h2>
          <p>Choose a project from the sidebar or create a new one to start managing tasks</p>
          <div className="features-list">
            <div className="feature-item">
              <ChevronRight size={20} className="feature-icon" />
              <span>Drag & drop tasks between columns</span>
            </div>
            <div className="feature-item">
              <ChevronRight size={20} className="feature-icon" />
              <span>AI-powered project summaries</span>
            </div>
            <div className="feature-item">
              <ChevronRight size={20} className="feature-icon" />
              <span>Ask questions about your tasks</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="kanban-board-container">
      {/* Board Header */}
      <div className="board-header-card">
        <div className="board-info">
          <h2>{selectedProject.name}</h2>
          {selectedProject.description && (
            <p className="board-description">{selectedProject.description}</p>
          )}
          <div className="board-stats">
            <span className="stat-item">
              <FileText size={16} />
              {tasks.length} tasks
            </span>
            <span className="stat-item">
              <Layers size={16} />
              {selectedProject.columns.length} columns
            </span>
          </div>
        </div>
        <button 
          className="ai-toggle-btn"
          onClick={() => setShowAI(!showAI)}
        >
          <Sparkles size={20} />
          AI Assistant
        </button>
      </div>
      
      {/* AI Assistant Panel */}
      {showAI && (
        <AIAssistant 
          projectId={selectedProject._id}
          onClose={() => setShowAI(false)}
        />
      )}
      
      {/* Kanban Columns */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board-columns-container">
          {selectedProject.columns.map((columnName) => (
            <Droppable key={columnName} droppableId={columnName}>
              {(provided, snapshot) => (
                <Column
                  columnName={columnName}
                  tasks={getTasksByColumn(columnName)}
                  onAddTask={() => handleAddTask(columnName)}
                  onEditTask={handleEditTask}
                  onDeleteTask={fetchTasks}
                  provided={provided}
                  isDraggingOver={snapshot.isDraggingOver}
                />
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
      
      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          task={editingTask}
          projectId={selectedProject._id}
          initialStatus={selectedColumn}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
};

export default KanbanBoard;