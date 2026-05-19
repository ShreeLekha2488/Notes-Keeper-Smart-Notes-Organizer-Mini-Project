import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import NoteCard from "../components/NoteCard";
import toast from "react-hot-toast";

import {
  getAllNotes,
  updateNoteById,
} from "../utils/noteStorage";

const Favourites = () => {

  const [notes, setNotes] = useState([]);

  const fetchNotes = () => {

    const allNotes = getAllNotes();

    const favouriteNotes = allNotes.filter(
      (note) =>
        note.favourite === true &&
        note.deleted !== true
    );

    setNotes(favouriteNotes);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const toggleFavourite = (id) => {

    updateNoteById(id, {
      favourite: false,
    });

    fetchNotes();

    toast.success("Removed From Favourites");
  };

  const deleteNote = (id) => {

    updateNoteById(id, {
      deleted: true,
    });

    fetchNotes();

    toast.success("Moved To Trash");
  };

  const togglePinned = (id, current) => {

    updateNoteById(id, {
      pinned: !current,
    });

    fetchNotes();
  };

  const toggleArchive = (id, current) => {

    updateNoteById(id, {
      archived: !current,
    });

    fetchNotes();
  };

  const toggleCompleted = (id, current) => {

    updateNoteById(id, {
      completed: !current,
    });

    fetchNotes();
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[225px] w-full p-4">

        <TopNavbar />

        <h1 className="text-3xl font-bold mb-6">
          Favourite Notes
        </h1>

        {notes.length === 0 ? (

          <div className="text-center text-gray-500 mt-20">
            No favourite notes found
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {notes.map((note) => (

              <NoteCard
                key={note.id}
                note={note}
                deleteNote={() => deleteNote(note.id)}
                toggleFavourite={() => toggleFavourite(note.id)}
                togglePinned={() => togglePinned(note.id, note.pinned)}
                toggleArchive={() => toggleArchive(note.id, note.archived)}
                toggleCompleted={() => toggleCompleted(note.id, note.completed)}
              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Favourites;