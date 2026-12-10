import { useNotes } from "../context/NotesContext";

function NoteCard({ note, onEdit }) {
  const { deleteNote, toggleArchive } = useNotes();

  return (
    <div className={`note-card ${note.color}`}>
      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <div className="note-actions">
        <button onClick={() => onEdit(note)}>
          Edit
        </button>

        <button onClick={() => toggleArchive(note.id)}>
          {note.archived ? "Restore" : "Archive"}
        </button>

        <button onClick={() => deleteNote(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;