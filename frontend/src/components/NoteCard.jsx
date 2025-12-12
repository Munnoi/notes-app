/**
 * NoteCard Component
 * Displays a single note with title, content preview, and action buttons
 * Used in the notes list to show individual notes
 */

/**
 * NoteCard Component
 * @param {Object} props - Component props
 * @param {Object} props.note - The note object to display
 * @param {Function} props.onEdit - Callback when edit button is clicked
 * @param {Function} props.onDelete - Callback when delete button is clicked
 */
function NoteCard({ note, onEdit, onDelete }) {
  /**
   * Format a date string into a readable format
   * @param {string} dateString - ISO date string from the API
   * @returns {string} Formatted date string
   */
  const formatDate = (dateString) => {
    // Create a Date object from the ISO string
    const date = new Date(dateString);

    // Use toLocaleDateString for locale-aware formatting
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  /**
   * Handle delete button click
   * Shows confirmation dialog before deleting
   */
  const handleDelete = () => {
    // Ask for confirmation before deleting
    // window.confirm returns true if user clicks OK
    if (window.confirm('Are you sure you want to delete this note?')) {
      // Call the onDelete callback with the note ID
      onDelete(note.id);
    }
  };

  return (
    // Main card container
    <div className="note-card">
      {/* Card header with title and action buttons */}
      <div className="note-card-header">
        {/* Note title */}
        <h3 className="note-title">{note.title}</h3>

        {/* Action buttons container */}
        <div className="note-actions">
          {/* Edit button - calls onEdit with the note object */}
          <button
            className="btn btn-edit"
            onClick={() => onEdit(note)}
            title="Edit note"
          >
            Edit
          </button>

          {/* Delete button - calls handleDelete which shows confirmation */}
          <button
            className="btn btn-delete"
            onClick={handleDelete}
            title="Delete note"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Note content area */}
      <div className="note-content">
        {/* Display the full note content */}
        {/* Using whitespace-pre-wrap in CSS to preserve line breaks */}
        <p>{note.content}</p>
      </div>

      {/* Card footer with timestamps */}
      <div className="note-card-footer">
        {/* Created date */}
        <span className="note-date">
          Created: {formatDate(note.created_at)}
        </span>

        {/* Only show updated date if it differs from created date */}
        {note.updated_at !== note.created_at && (
          <span className="note-date">
            Updated: {formatDate(note.updated_at)}
          </span>
        )}
      </div>
    </div>
  );
}

// Export the component
export default NoteCard;
