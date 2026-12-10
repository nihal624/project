import { useState } from "react";
import { useNotes } from "../context/NotesContext";

function NoteForm({ editNote, setEditNote }) {
  const { createNote, updateNote } = useNotes();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("yellow");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const noteData = {
      title,
      content,
      color,
      tags: []
    };

    if (editNote) {
      await updateNote(editNote.id, noteData);
      setEditNote(null);
    } else {
      await createNote(noteData);
    }

    setTitle("");
    setContent("");
    setColor("yellow");
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Note title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
      >
        <option value="yellow">Yellow</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="pink">Pink</option>
      </select>

      <button type="submit">
        {editNote ? "Update Note" : "Add Note"}
      </button>

      {editNote && (
        <button
          type="button"
          onClick={() => setEditNote(null)}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default NoteForm;