/**
 * API Service
 * Centralized API calls to backend
 */

import axios from 'axios';

// Base URL for API (change this to your backend URL)
const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== PROJECT API ====================

/**
 * Fetch all projects
 */
export const getAllProjects = async () => {
  const response = await api.get('/projects');
  return response.data;
};

/**
 * Fetch single project by ID
 */
export const getProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};

/**
 * Create new project
 */
export const createProject = async (projectData) => {
  const response = await api.post('/projects', projectData);
  return response.data;
};

/**
 * Update existing project
 */
export const updateProject = async (id, projectData) => {
  const response = await api.put(`/projects/${id}`, projectData);
  return response.data;
};

/**
 * Delete project
 */
export const deleteProject = async (id) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};

// ==================== TASK API ====================

/**
 * Fetch all tasks for a project
 */
export const getTasksByProject = async (projectId) => {
  const response = await api.get(`/tasks/project/${projectId}`);
  return response.data;
};

/**
 * Fetch single task by ID
 */
export const getTaskById = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

/**
 * Create new task
 */
export const createTask = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data;
};

/**
 * Update existing task
 */
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}`, taskData);
  return response.data;
};

/**
 * Move task (for drag and drop)
 */
export const moveTask = async (id, moveData) => {
  const response = await api.put(`/tasks/${id}/move`, moveData);
  return response.data;
};

/**
 * Delete task
 */
export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

// ==================== AI API ====================

/**
 * Summarize project tasks using AI
 */
export const summarizeProject = async (projectId) => {
  const response = await api.post(`/ai/summarize/${projectId}`);
  return response.data;
};

/**
 * Ask question about specific task
 */
export const askTaskQuestion = async (taskId, question) => {
  const response = await api.post('/ai/ask', { taskId, question });
  return response.data;
};

/**
 * Ask question about project
 */
export const askProjectQuestion = async (projectId, question) => {
  const response = await api.post('/ai/ask-project', { projectId, question });
  return response.data;
};

export default api;