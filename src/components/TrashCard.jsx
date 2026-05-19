// src/components/TrashCard.jsx

import {
  FaTrashRestore,
  FaTrash
} from "react-icons/fa";

const TrashCard = ({
  note,
  restoreNote,
  deletePermanent
}) => {

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 border">

      <h2 className="text-2xl font-bold mb-3">
        {note.title}
      </h2>

      <p className="text-gray-600 mb-6">
        {note.content}
      </p>

      <div className="flex justify-between items-center">

        {/* Restore */}

        <button
          onClick={() => restoreNote(note.id)}
          className="text-green-600 text-2xl"
        >
          <FaTrashRestore />
        </button>

        {/* Delete Permanent */}

        <button
          onClick={() => deletePermanent(note.id)}
          className="text-red-600 text-2xl"
        >
          <FaTrash />
        </button>

      </div>

    </div>
  );
};

export default TrashCard;