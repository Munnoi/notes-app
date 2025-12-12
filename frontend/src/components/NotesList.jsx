/**
 * NotesList Component
 * Displays a list of notes or appropriate messages for empty/loading states
 * Maps through notes array and renders NoteCard for each note
 */

// Import the NoteCard component for rendering individual notes
import NoteCard from './NoteCard';

/**
 * NotesList Component
 * @param {Object} props - Component props
 * @param {Array} props.notes - Array of note objects to display
 * @param {boolean} props.loading - Whether notes are being loaded
 * @param {Function} props.onEdit - Callback when a note's edit button is clicked
 * @param {Function} props.onDelete - Callback when a note's delete button is clicked
 */
function NotesList({ notes, loading, onEdit, onDelete }) {
  // Show loading state while fetching notes
  if (loading) {
    return (
      <div className="notes-list-message">
        {/* Loading indicator */}
        <p>Loading notes...</p>
      </div>
    );
  }

  // Show empty state when no notes exist
  if (notes.length === 0) {
    return (
      <div className="notes-list-message">
        {/* Empty state message */}
        <p>No notes yet. Create your first note above!</p>
      </div>
    );
  }

  // Render the list of notes
  return (
    <div className="notes-list">
      {/* Map through the notes array and render a NoteCard for each */}
      {notes.map((note) => (
        // Each child in a list needs a unique 'key' prop for React's reconciliation
        // We use the note's ID as it's guaranteed to be unique
        <NoteCard
          key={note.id}
          note={note}
          // Pass down the edit handler
          onEdit={onEdit}
          // Pass down the delete handler
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

// Export the component
export default NotesList;
