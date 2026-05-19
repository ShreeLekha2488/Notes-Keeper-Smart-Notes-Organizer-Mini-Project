import React from "react";

import {
  FaTrash,
  FaHeart,
  FaThumbtack,
  FaArchive,
  FaEdit,
  FaCheck,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const NoteCard = ({
  note,
  deleteNote,
  toggleFavourite,
  togglePinned,
  toggleArchive,
  toggleCompleted,
}) => {

  const navigate = useNavigate();

  return (

    <div className="relative bg-white rounded-3xl shadow-lg border hover:shadow-2xl transition duration-300 w-full h-[300px] flex flex-col overflow-hidden">

      {/* PINNED ICON TOP RIGHT */}
      <button
        onClick={() =>
          togglePinned(note.id)
        }
        className={`absolute top-5 right-5 text-2xl transition z-10 ${
          note.pinned
            ? "text-blue-500"
            : "text-gray-300 hover:text-blue-500"
        }`}
      >
        <FaThumbtack />
      </button>

      {/* NOTE CONTENT */}
      <div
        onClick={() =>
          navigate(`/view-note/${note.id}`)
        }
        className="flex-1 cursor-pointer p-5 overflow-hidden pr-12"
      >

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-gray-800 mb-4 line-clamp-2">
          {note.title}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-gray-600 whitespace-pre-wrap leading-7 overflow-hidden line-clamp-[9]">
          {note.content}
        </p>

      </div>

      {/* FIXED FOOTER */}
      <div className="border-t bg-white px-5 py-4 flex justify-between items-center mt-auto">

        {/* LEFT ICONS */}
        <div className="flex gap-4">

          {/* FAVOURITE */}
          <button
            onClick={() =>
              toggleFavourite(note.id)
            }
            className={`text-xl transition ${
              note.favourite
                ? "text-red-500"
                : "text-gray-400 hover:text-red-500"
            }`}
          >
            <FaHeart />
          </button>

          {/* ARCHIVE */}
          <button
            onClick={() =>
              toggleArchive(note.id)
            }
            className={`text-xl transition ${
              note.archived
                ? "text-yellow-500"
                : "text-gray-400 hover:text-yellow-500"
            }`}
          >
            <FaArchive />
          </button>

          {/* COMPLETE */}
          <button
            onClick={() =>
              toggleCompleted(note.id)
            }
            className={`text-xl transition ${
              note.completed
                ? "text-green-500"
                : "text-gray-400 hover:text-green-500"
            }`}
          >
            <FaCheck />
          </button>

        </div>

        {/* RIGHT ICONS */}
        <div className="flex gap-4">

          {/* EDIT */}
          <button
            onClick={() =>
              navigate(`/edit-note/${note.id}`)
            }
            className="text-blue-500 hover:text-blue-700 text-xl transition"
          >
            <FaEdit />
          </button>

          {/* DELETE */}
          <button
            onClick={() =>
              deleteNote(note.id)
            }
            className="text-red-500 hover:text-red-700 text-xl transition"
          >
            <FaTrash />
          </button>

        </div>

      </div>

    </div>
  );
};

export default NoteCard;