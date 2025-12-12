/**
 * App Component - Main Application Component
 * This is the root component that manages the application state
 * and orchestrates all other components
 */

// Import React hooks for state management and side effects
import { useState, useEffect } from 'react';

// Import child components
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';

// Import API service functions
import { getAllNotes, createNote, updateNote, deleteNote } from './services/api';

// Import component-specific styles
import './App.css';

/**
 * Main App Component
 * Manages global state and handles CRUD operations
 */
function App() {
  // State for storing all notes fetched from the API
  const [notes, setNotes] = useState([]);

  // State for tracking loading status during API calls
  const [loading, setLoading] = useState(true);

  // State for storing error messages
  const [error, setError] = useState('');

  // State for the note currently being edited (null when not editing)
  const [editingNote, setEditingNote] = useState(null);

  /**
   * Fetch all notes from the API
   * Called on component mount and after CRUD operations
   */
  const fetchNotes = async () => {
    try {
      // Set loading state before API call
      setLoading(true);
      // Clear any previous errors
      setError('');

      // Call API to get all notes
      const data = await getAllNotes();

      // Update state with fetched notes
      setNotes(data);
    } catch (err) {
      // Set error message if fetch fails
      console.error('Error fetching notes:', err);
      setError('Failed to load notes. Make sure the backend server is running.');
    } finally {
      // Always clear loading state
      setLoading(false);
    }
  };

  // useEffect hook to fetch notes when component mounts
  // Empty dependency array [] means this runs once on mount
  useEffect(() => {
    fetchNotes();
  }, []);

  /**
   * Handle creating a new note
   * @param {Object} noteData - Object containing title and content
   */
  const handleCreateNote = async (noteData) => {
    try {
      // Call API to create the note
      await createNote(noteData);

      // Refresh the notes list to show the new note
      await fetchNotes();
    } catch (err) {
      console.error('Error creating note:', err);
      // Re-throw to let the form component handle the error
      throw new Error('Failed to create note');
    }
  };

  /**
   * Handle updating an existing note
   * @param {Object} noteData - Object containing updated title and content
   */
  const handleUpdateNote = async (noteData) => {
    // Ensure we have a note being edited
    if (!editingNote) return;

    try {
      // Call API to update the note
      await updateNote(editingNote.id, noteData);

      // Clear the editing state
      setEditingNote(null);

      // Refresh the notes list to show the updated note
      await fetchNotes();
    } catch (err) {
      console.error('Error updating note:', err);
      throw new Error('Failed to update note');
    }
  };

  /**
   * Handle deleting a note
   * @param {string} noteId - The ID of the note to delete
   */
  const handleDeleteNote = async (noteId) => {
    try {
      // Call API to delete the note
      await deleteNote(noteId);

      // If we were editing the deleted note, clear the editing state
      if (editingNote?.id === noteId) {
        setEditingNote(null);
      }

      // Refresh the notes list
      await fetchNotes();
    } catch (err) {
      console.error('Error deleting note:', err);
      setError('Failed to delete note');
    }
  };

  /**
   * Handle clicking the edit button on a note
   * @param {Object} note - The note to edit
   */
  const handleEditClick = (note) => {
    // Set the note as the one being edited
    // This will change the form to edit mode
    setEditingNote(note);

    // Scroll to the top of the page where the form is
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Handle canceling an edit
   * Clears the editing state to switch back to create mode
   */
  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  return (
    // Main app container
    <div className="app">
      {/* App header */}
      <header className="app-header">
        <h1>Notes App</h1>
        <p>Create, edit, and manage your notes</p>
      </header>

      {/* Main content area */}
      <main className="app-main">
        {/* Error display area */}
        {error && (
          <div className="error-banner">
            {error}
            {/* Button to dismiss the error */}
            <button onClick={() => setError('')} className="error-dismiss">
              ×
            </button>
          </div>
        )}

        {/* Note form section */}
        <section className="form-section">
          <NoteForm
            // Conditional submit handler based on edit mode
            onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
            // Pass the note being edited (or null for create mode)
            initialData={editingNote}
            // Only show cancel button when editing
            onCancel={editingNote ? handleCancelEdit : null}
          />
        </section>

        {/* Notes list section */}
        <section className="notes-section">
          <h2>Your Notes</h2>
          <NotesList
            notes={notes}
            loading={loading}
            onEdit={handleEditClick}
            onDelete={handleDeleteNote}
          />
        </section>
      </main>

      {/* App footer */}
      <footer className="app-footer">
        <p>Built with React, FastAPI, and MongoDB</p>
      </footer>
    </div>
  );
}

// Export the App component
export default App;
