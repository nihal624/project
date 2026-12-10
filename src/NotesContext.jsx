import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const NotesContext = createContext();

const API = "http://localhost:3000/notes";

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  // GET NOTES
  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(API);

      setNotes(response.data);
    } catch (error) {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // CREATE NOTE
  const createNote = async (note) => {
    try {
      const newNote = {
        ...note,
        archived: false,
        tags: note.tags || [],
        stock: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const response = await axios.post(API, newNote);

      setNotes((prev) => [...prev, response.data]);

      toast.success("Note created successfully!");
    } catch (error) {
      toast.error("Failed to create note");
    }
  };

  // UPDATE NOTE
  const updateNote = async (id, updates) => {
    try {
      const response = await axios.patch(`${API}/${id}`, {
        ...updates,
        updatedAt: new Date().toISOString()
      });

      setNotes((prev) =>
        prev.map((note) =>
          String(note.id) === String(id) ? response.data : note
        )
      );

      toast.success("Note updated successfully!");
    } catch (error) {
      toast.error("Failed to update note");
    }
  };

  // DELETE NOTE
  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);

      setNotes((prev) =>
        prev.filter((note) => String(note.id) !== String(id))
      );

      toast.success("Note deleted!");
    } catch (error) {
      toast.error("Failed to delete note");
    }
  };

  // ARCHIVE NOTE
  const toggleArchive = async (id) => {
    const note = notes.find(
      (item) => String(item.id) === String(id)
    );

    if (!note) return;

    await updateNote(id, {
      archived: !note.archived
    });

    toast.success(
      note.archived ? "Note restored!" : "Note archived!"
    );
  };

  // SEARCH NOTES
  const searchNotes = (query) => {
    setSearch(query);
  };

  const filteredNotes = notes.filter((note) => {
    const value = search.toLowerCase();

    return (
      note.title.toLowerCase().includes(value) ||
      note.content.toLowerCase().includes(value)
    );
  });

  return (
    <NotesContext.Provider
      value={{
        notes: filteredNotes,
        loading,
        error,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
        searchNotes,
        fetchNotes
      }}
    >
      <Toaster position="top-right" />
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}