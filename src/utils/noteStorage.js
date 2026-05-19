// GET ALL NOTES
export const getAllNotes = () => {
  return JSON.parse(localStorage.getItem("notes")) || [];
};

// SAVE ALL NOTES
export const saveAllNotes = (notes) => {
  localStorage.setItem(
    "notes",
    JSON.stringify(notes)
  );
};

// UPDATE NOTE BY ID
export const updateNoteById = (id, updatedFields) => {

  const allNotes = getAllNotes();

  const updatedNotes = allNotes.map((note) =>
    note.id === id
      ? { ...note, ...updatedFields }
      : note
  );

  saveAllNotes(updatedNotes);

  return updatedNotes;
};