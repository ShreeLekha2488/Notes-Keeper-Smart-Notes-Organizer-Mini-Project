import { useState } from "react";

import { FaMicrophone } from "react-icons/fa";

import toast from "react-hot-toast";

const NoteForm = ({ addNote }) => {

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [listening, setListening] =
    useState(false);

  // START VOICE NOTE
  const startVoice = () => {

    // CHECK BROWSER SUPPORT
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      toast.error(
        "Voice Recognition Not Supported"
      );

      return;
    }

    // CREATE RECOGNITION
    const recognition =
      new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = false;

    // START
    recognition.start();

    setListening(true);

    toast.success("Listening...");

    // RESULT
    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      setContent((prev) =>
        prev + " " + transcript
      );

      toast.success("Voice Added");
    };

    // ERROR
    recognition.onerror = (event) => {

      console.log(event.error);

      if (event.error === "not-allowed") {

        toast.error(
          "Please Allow Microphone Permission"
        );

      } else if (
        event.error === "no-speech"
      ) {

        toast.error(
          "No Voice Detected"
        );

      } else {

        toast.error(
          "Voice Recognition Failed"
        );
      }

      setListening(false);
    };

    // END
    recognition.onend = () => {

      setListening(false);
    };
  };

  // ADD NOTE
  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title || !content) {

      toast.error(
        "Please Fill All Fields"
      );

      return;
    }

    const newNote = {

      id: Date.now(),

      title,

      content,

      createdAt: new Date(),

      favourite: false,

      pinned: false,

      archived: false,

      deleted: false,

      completed: false,
    };

    addNote(newNote);

    // CLEAR
    setTitle("");

    setContent("");

    toast.success("Note Added");
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md"
    >

      {/* TITLE */}
      <input
        type="text"
        placeholder="Enter Note Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="w-full border p-4 rounded-xl mb-4 outline-none"
      />

      {/* CONTENT */}
      <textarea
        placeholder="Enter Note Content"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="w-full border p-4 rounded-xl h-40 outline-none"
      />

      {/* BUTTONS */}
      <div className="flex gap-4 mt-4">

        {/* VOICE BUTTON */}
        <button
          type="button"
          onClick={startVoice}
          className={`px-5 py-3 rounded-xl flex items-center gap-2 text-white ${
            listening
              ? "bg-red-500"
              : "bg-pink-500 hover:bg-pink-600"
          }`}
        >

          <FaMicrophone />

          {listening
            ? "Listening..."
            : "Voice Note"}

        </button>

        {/* ADD NOTE */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >

          Add Note

        </button>

      </div>

    </form>
  );
};

export default NoteForm;