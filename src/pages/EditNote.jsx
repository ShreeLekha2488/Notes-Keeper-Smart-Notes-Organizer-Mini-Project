import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const EditNote = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const notes =
    JSON.parse(localStorage.getItem("notes")) || [];

  const note = notes.find(
    (n) => n.id === Number(id)
  );

  const [title, setTitle] = useState(
    note?.title || ""
  );

  const [content, setContent] = useState(
    note?.content || ""
  );

  const handleUpdate = () => {

    const updatedNotes = notes.map((n) =>
      n.id === Number(id)
        ? {
            ...n,
            title,
            content,
          }
        : n
    );

    localStorage.setItem(
      "notes",
      JSON.stringify(updatedNotes)
    );

    toast.success("Note Updated");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white p-8">

      <div className="max-w-3xl mx-auto bg-gray-100 p-8 rounded-3xl shadow-lg">

        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Edit Note
        </h1>

        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full p-4 rounded-2xl border mb-6 outline-none"
        />

        <textarea
          placeholder="Note Description"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          rows="12"
          className="w-full p-4 rounded-2xl border outline-none"
        />

        <button
          onClick={handleUpdate}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl"
        >
          Save Changes
        </button>

      </div>
    </div>
  );
};

export default EditNote;