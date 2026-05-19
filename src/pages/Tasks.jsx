import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import NoteCard from "../components/NoteCard";
import toast from "react-hot-toast";

import {
  getAllNotes,
  updateNoteById,
} from "../utils/noteStorage";

const Tasks = () => {

  const [notes, setNotes] = useState([]);

  // FETCH COMPLETED TASKS
  const fetchTasks = () => {

    try {

      const allNotes = getAllNotes();

      const completedTasks = allNotes.filter(
        (note) =>
          note.completed === true &&
          note.deleted !== true
      );

      setNotes(completedTasks);

    } catch (error) {

      console.log(error);

      toast.error("Failed To Load Tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // MARK AS INCOMPLETE
  const toggleCompleted = (id) => {

    updateNoteById(id, {
      completed: false,
    });

    fetchTasks();

    toast.success("Task Marked Incomplete");
  };

  // DELETE NOTE
  const deleteNote = (id) => {

    updateNoteById(id, {
      deleted: true,
    });

    fetchTasks();

    toast.success("Moved To Trash");
  };

  // TOGGLE FAVOURITE
  const toggleFavourite = (id, current) => {

    updateNoteById(id, {
      favourite: !current,
    });

    fetchTasks();
  };

  // TOGGLE PINNED
  const togglePinned = (id, current) => {

    updateNoteById(id, {
      pinned: !current,
    });

    fetchTasks();
  };

  // TOGGLE ARCHIVE
  const toggleArchive = (id, current) => {

    updateNoteById(id, {
      archived: !current,
    });

    fetchTasks();
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[225px] w-full p-4">

        <TopNavbar />

        <h1 className="text-3xl font-bold mb-6">
          Completed Tasks
        </h1>

        {notes.length === 0 ? (

          <div className="text-center text-gray-500 mt-20">
            No Completed Tasks
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {notes.map((note) => (

              <NoteCard
                key={note.id}
                note={note}
                deleteNote={() => deleteNote(note.id)}
                toggleCompleted={() =>
                  toggleCompleted(note.id)
                }
                toggleFavourite={() =>
                  toggleFavourite(
                    note.id,
                    note.favourite
                  )
                }
                togglePinned={() =>
                  togglePinned(
                    note.id,
                    note.pinned
                  )
                }
                toggleArchive={() =>
                  toggleArchive(
                    note.id,
                    note.archived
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

export default Tasks;