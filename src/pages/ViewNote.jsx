import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const ViewNote = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const notes =
    JSON.parse(localStorage.getItem("notes")) || [];

  const note = notes.find(
    (n) => n.id === Number(id)
  );

  if (!note) {
    return (
      <div className="p-10 text-center text-2xl">
        Note Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-8">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 bg-blue-600 text-white px-5 py-2 rounded-xl"
      >
        Back
      </button>

      <div className="bg-gray-100 rounded-3xl p-8 shadow-lg">

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          {note.title}
        </h1>

        <p className="text-gray-700 text-lg leading-8 whitespace-pre-wrap">
          {note.content}
        </p>

      </div>
    </div>
  );
};

export default ViewNote;