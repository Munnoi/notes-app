/**
 * NoteForm Component
 * A reusable form component for creating and editing notes
 * Uses controlled inputs with React state
 */

// Import useState hook for managing form state
import { useState, useEffect } from 'react';

/**
 * NoteForm Component
 * @param {Object} props - Component props
 * @param {Function} props.onSubmit - Callback function when form is submitted
 * @param {Object} props.initialData - Initial data for editing (optional)
 * @param {Function} props.onCancel - Callback function when cancel is clicked (optional)
 */
function NoteForm({ onSubmit, initialData = null, onCancel = null }) {
  // State for the title input field
  // Initialize with initialData if editing, empty string if creating
  const [title, setTitle] = useState(initialData?.title || '');

  // State for the content textarea
  const [content, setContent] = useState(initialData?.content || '');

  // State for tracking form submission (loading state)
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State for displaying error messages
  const [error, setError] = useState('');

  // Effect to update form when initialData changes (for editing different notes)
  useEffect(() => {
    // Update form fields when initialData changes
    setTitle(initialData?.title || '');
    setContent(initialData?.content || '');
  }, [initialData]);

  /**
   * Handle form submission
   * @param {Event} e - Form submit event
   */
  const handleSubmit = async (e) => {
    // Prevent default form submission (page reload)
    e.preventDefault();

    // Clear any previous errors
    setError('');

    // Basic validation - check for empty fields
    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    if (!content.trim()) {
      setError('Content is required');
      return;
    }

    // Set loading state
    setIsSubmitting(true);

    try {
      // Call the onSubmit callback with form data
      await onSubmit({ title: title.trim(), content: content.trim() });

      // Clear form only if creating a new note (not editing)
      if (!initialData) {
        setTitle('');
        setContent('');
      }
    } catch (err) {
      // Display error message if submission fails
      setError(err.message || 'Failed to save note');
    } finally {
      // Reset loading state
      setIsSubmitting(false);
    }
  };

  return (
    // Form element with submit handler
    <form onSubmit={handleSubmit} className="note-form">
      {/* Form title - different for create vs edit mode */}
      <h2>{initialData ? 'Edit Note' : 'Create New Note'}</h2>

      {/* Error message display */}
      {error && <div className="error-message">{error}</div>}

      {/* Title input field */}
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          // Controlled input - value is tied to state
          value={title}
          // Update state on every keystroke
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          // Disable input while submitting
          disabled={isSubmitting}
          // Maximum length matching backend validation
          maxLength={100}
        />
      </div>

      {/* Content textarea */}
      <div className="form-group">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          // Controlled textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter note content..."
          disabled={isSubmitting}
          // Set number of visible rows
          rows={5}
        />
      </div>

      {/* Form action buttons */}
      <div className="form-actions">
        {/* Submit button - text changes based on state */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {/* Show different text based on loading and edit state */}
          {isSubmitting
            ? 'Saving...'
            : initialData
              ? 'Update Note'
              : 'Create Note'}
        </button>

        {/* Cancel button - only shown when editing (onCancel provided) */}
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

// Export the component for use in other files
export default NoteForm;
