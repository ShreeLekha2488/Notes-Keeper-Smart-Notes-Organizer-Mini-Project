import { useEffect, useState } from "react";

import {
  FaTrash,
  FaUndo,
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

import toast from "react-hot-toast";

import {
  getAllNotes,
  saveAllNotes,
  updateNoteById,
} from "../utils/noteStorage";

const Trash = () => {

  const [notes, setNotes] = useState([]);

  // FETCH TRASH NOTES
  const fetchTrashNotes = () => {

    try {

      const allNotes = getAllNotes();

      const trashNotes = allNotes.filter(
        (note) => note.deleted === true
      );

      setNotes(trashNotes);

    } catch (error) {

      console.log(error);

      toast.error("Failed To Load Trash");
    }
  };

  useEffect(() => {
    fetchTrashNotes();
  }, []);

  // RESTORE NOTE
  const restoreNote = (id) => {

    updateNoteById(id, {
      deleted: false,
    });

    fetchTrashNotes();

    toast.success("Note Restored");
  };

  // DELETE FOREVER
  const deleteForever = (id) => {

    const allNotes = getAllNotes();

    const updatedNotes = allNotes.filter(
      (note) => note.id !== id
    );

    saveAllNotes(updatedNotes);

    fetchTrashNotes();

    toast.success("Deleted Permanently");
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[260px] w-full p-6">

        <TopNavbar />

        <h1 className="text-3xl font-bold mb-6">
          Trash Notes
        </h1>

        {notes.length === 0 ? (

          <p className="text-center text-gray-500 mt-20">
            Trash Is Empty
          </p>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {notes.map((note) => (

              <div
                key={note.id}
                className="bg-white p-5 rounded-2xl shadow-md"
              >

                <h2 className="font-bold text-xl">
                  {note.title}
                </h2>

                <p className="text-gray-600 mt-2">
                  {note.content}
                </p>

                <div className="flex gap-4 mt-5">

                  {/* RESTORE ICON */}
                  <button
                    onClick={() => restoreNote(note.id)}
                    className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full"
                  >
                    <FaUndo size={18} />
                  </button>

                  {/* DELETE ICON */}
                  <button
                    onClick={() => deleteForever(note.id)}
                    className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full"
                  >
                    <FaTrash size={18} />
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Trash;