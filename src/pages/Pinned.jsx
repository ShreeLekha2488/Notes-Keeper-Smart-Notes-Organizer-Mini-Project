import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import NoteCard from "../components/NoteCard";
import toast from "react-hot-toast";

import {
  getAllNotes,
  updateNoteById,
} from "../utils/noteStorage";

const Pinned = () => {

  const [notes, setNotes] = useState([]);

  // FETCH PINNED NOTES
  const fetchNotes = () => {

    try {

      const allNotes = getAllNotes();

      const pinnedNotes = allNotes.filter(
        (note) =>
          note.pinned === true &&
          note.deleted !== true
      );

      setNotes(pinnedNotes);

    } catch (error) {

      console.log(error);

      toast.error("Failed To Load Pinned Notes");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // UNPIN NOTE
  const togglePinned = (id) => {

    updateNoteById(id, {
      pinned: false,
    });

    fetchNotes();

    toast.success("Unpinned Successfully");
  };

  // DELETE NOTE
  const deleteNote = (id) => {

    updateNoteById(id, {
      deleted: true,
    });

    fetchNotes();

    toast.success("Moved To Trash");
  };

  // TOGGLE FAVOURITE
  const toggleFavourite = (id, current) => {

    updateNoteById(id, {
      favourite: !current,
    });

    fetchNotes();
  };

  // TOGGLE ARCHIVE
  const toggleArchive = (id, current) => {

    updateNoteById(id, {
      archived: !current,
    });

    fetchNotes();
  };

  // TOGGLE COMPLETED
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
          Pinned Notes
        </h1>

        {notes.length === 0 ? (

          <div className="text-center text-gray-500 mt-20">
            No pinned notes found
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {notes.map((note) => (

              <NoteCard
                key={note.id}
                note={note}
                deleteNote={() => deleteNote(note.id)}
                togglePinned={() => togglePinned(note.id)}
                toggleFavourite={() =>
                  toggleFavourite(
                    note.id,
                    note.favourite
                  )
                }
                toggleArchive={() =>
                  toggleArchive(
                    note.id,
                    note.archived
                  )
                }
                toggleCompleted={() =>
                  toggleCompleted(
                    note.id,
                    note.completed
                  )
                }
              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Pinned;