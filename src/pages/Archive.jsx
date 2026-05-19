import { useEffect, useState } from "react";

import { FaArchive } from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

import toast from "react-hot-toast";

import {
  getAllNotes,
  updateNoteById,
} from "../utils/noteStorage";

const Archive = () => {

  const [notes, setNotes] = useState([]);

  // FETCH ARCHIVED NOTES
  const fetchNotes = () => {

    try {

      const allNotes = getAllNotes();

      // ONLY ARCHIVED NOTES
      const archivedNotes = allNotes.filter(
        (note) =>
          note.archived === true &&
          note.deleted !== true
      );

      setNotes(archivedNotes);

    } catch (error) {

      console.log(error);

      toast.error("Failed To Load Archive Notes");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // UNARCHIVE NOTE
  const unarchiveNote = (id) => {

    try {

      updateNoteById(id, {
        archived: false,
      });

      fetchNotes();

      toast.success("Removed From Archive");

    } catch (error) {

      console.log(error);

      toast.error("Failed To Unarchive");
    }
  };

  return (

    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[260px] w-full p-6">

        <TopNavbar />

        <h1 className="text-3xl font-bold mb-6">
          Archived Notes
        </h1>

        {notes.length === 0 ? (

          <div className="text-center text-gray-500 mt-20">
            No Archived Notes Found
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {notes.map((note) => (

              <div
                key={note.id}
                className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition"
              >

                <h2 className="font-bold text-xl">
                  {note.title}
                </h2>

                <p className="text-gray-600 mt-3">
                  {note.content}
                </p>

                <div className="flex justify-end mt-5">

                  {/* UNARCHIVE ICON BUTTON */}
                  <button
                    onClick={() => unarchiveNote(note.id)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white p-3 rounded-full"
                  >
                    <FaArchive size={18} />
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

export default Archive;