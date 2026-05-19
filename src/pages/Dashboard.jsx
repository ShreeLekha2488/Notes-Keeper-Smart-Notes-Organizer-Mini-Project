// src/pages/Dashboard.jsx

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

import toast from "react-hot-toast";

const Dashboard = () => {

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // AI MODAL
  const [showAI, setShowAI] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  // AI OPEN FROM LOCALSTORAGE
  useEffect(() => {
    const shouldOpenAI = localStorage.getItem("openAI");

    if (shouldOpenAI === "true") {
      setShowAI(true);
      localStorage.removeItem("openAI");
    }
  }, []);

  // LOAD NOTES
  useEffect(() => {
    const savedNotes =
      JSON.parse(localStorage.getItem("notes")) || [];

    const activeNotes = savedNotes.filter(
      (note) =>
        note.deleted !== true &&
        note.archived !== true
    );

    setNotes(activeNotes);
  }, []);

  // SAVE NOTES
  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  // ADD NOTE
  const addNote = (note) => {
    const newNote = {
      id: Date.now(),
      title: note.title,
      content: note.content,
      favourite: false,
      pinned: false,
      archived: false,
      deleted: false,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };

    const updatedNotes = [newNote, ...notes];

    saveNotes(updatedNotes);
    toast.success("Note Added Successfully");

    setShowForm(false);
  };

  // DELETE NOTE
  const deleteNote = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, deleted: true } : note
    );

    saveNotes(updatedNotes);
    toast.success("Moved To Trash");
  };

  // TOGGLES
  const toggleFavourite = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, favourite: !note.favourite }
        : note
    );
    saveNotes(updatedNotes);
  };

  const togglePinned = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, pinned: !note.pinned }
        : note
    );
    saveNotes(updatedNotes);
  };

  const toggleArchive = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, archived: !note.archived }
        : note
    );
    saveNotes(updatedNotes);
  };

  const toggleCompleted = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, completed: !note.completed }
        : note
    );
    saveNotes(updatedNotes);
  };

  // EDIT NOTE
  const editNote = (note) => {
    const updatedTitle = prompt("Edit Title", note.title);
    const updatedContent = prompt("Edit Content", note.content);

    if (!updatedTitle || !updatedContent) return;

    const updatedNotes = notes.map((n) =>
      n.id === note.id
        ? { ...n, title: updatedTitle, content: updatedContent }
        : n
    );

    saveNotes(updatedNotes);
  };

  // SEARCH FILTER (WORKING)
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  // AI GENERATE
  const generateAI = () => {
    if (!prompt) {
      setResponse("Please enter something...");
      return;
    }

    setResponse(`AI Response for: "${prompt}"`);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="ml-[225px] w-full p-4">

        <TopNavbar />

        {/* HEADER ROW */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">

          {/* TITLE */}
          <h1 className="text-4xl font-bold text-gray-800">
            Dashboard
          </h1>

          {/* SEARCH BAR (CENTER) */}
          <div className="w-full max-w-md">
            <input
              type="text"
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 border rounded-2xl outline-none focus:border-blue-500"
            />
          </div>

          {/* + NEW NOTE BUTTON */}
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl"
          >
            + New Note
          </button>

        </div>

        {/* NOTE FORM */}
        {showForm && <NoteForm addNote={addNote} />}

        {/* NOTES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">

          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              deleteNote={deleteNote}
              toggleFavourite={toggleFavourite}
              togglePinned={togglePinned}
              toggleArchive={toggleArchive}
              toggleCompleted={toggleCompleted}
              editNote={editNote}
            />
          ))}

        </div>
      </div>

      {/* ================= AI MODAL (NO BUTTON, STILL WORKS VIA LOCALSTORAGE) ================= */}
      {showAI && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl">

            <div className="bg-purple-600 text-white p-5 flex justify-between">
              <h1 className="text-3xl font-bold">AI Assistant</h1>

              <button onClick={() => setShowAI(false)} className="text-3xl">
                ×
              </button>
            </div>

            <div className="p-6">

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-52 border p-4 rounded-xl"
                placeholder="Ask AI anything..."
              />

              <button
                onClick={generateAI}
                className="mt-5 bg-purple-600 text-white px-6 py-3 rounded-xl"
              >
                Generate
              </button>

              {response && (
                <div className="mt-5 bg-gray-100 p-4 rounded-xl">
                  {response}
                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Dashboard;