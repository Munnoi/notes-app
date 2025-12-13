/**
 * API Service Module
 * This module handles all HTTP requests to the FastAPI backend
 * Uses Axios for making HTTP requests with better error handling and interceptors
 */

// Import axios for making HTTP requests
import axios from 'axios';

// Base URL for the FastAPI backend
// In production (Vercel), set VITE_API_URL to your Render Backend URL
// In Docker, it defaults to '/api' which Nginx proxies
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Create an axios instance with default configuration
// This allows us to set base URL and headers once
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    // Set content type to JSON for all requests
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all notes from the API
 * @returns {Promise<Array>} Array of note objects
 */
export const getAllNotes = async () => {
  // GET request to /notes endpoint
  const response = await api.get('/notes');
  // Axios wraps the response data in a 'data' property
  return response.data;
};

/**
 * Fetch a single note by ID
 * @param {string} id - The note ID
 * @returns {Promise<Object>} The note object
 */
export const getNoteById = async (id) => {
  // GET request to /notes/{id} endpoint
  const response = await api.get(`/notes/${id}`);
  return response.data;
};

/**
 * Create a new note
 * @param {Object} noteData - Object containing title and content
 * @returns {Promise<Object>} The created note object with ID and timestamps
 */
export const createNote = async (noteData) => {
  // POST request to /notes endpoint with note data in request body
  const response = await api.post('/notes', noteData);
  return response.data;
};

/**
 * Update an existing note
 * @param {string} id - The note ID to update
 * @param {Object} noteData - Object containing updated title and/or content
 * @returns {Promise<Object>} The updated note object
 */
export const updateNote = async (id, noteData) => {
  // PUT request to /notes/{id} endpoint with updated data
  const response = await api.put(`/notes/${id}`, noteData);
  return response.data;
};

/**
 * Delete a note
 * @param {string} id - The note ID to delete
 * @returns {Promise<void>} No content returned on success
 */
export const deleteNote = async (id) => {
  // DELETE request to /notes/{id} endpoint
  // Returns 204 No Content on success
  await api.delete(`/notes/${id}`);
};

// Export the axios instance in case it's needed for custom requests
export default api;
