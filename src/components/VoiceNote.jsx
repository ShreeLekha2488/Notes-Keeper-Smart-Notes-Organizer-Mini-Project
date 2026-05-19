import { useState } from "react";

import { FaMicrophone } from "react-icons/fa";

import toast from "react-hot-toast";

function VoiceNote() {

  const [content, setContent] = useState("");

  // START VOICE
  const startVoice = () => {

    // SUPPORT CHECK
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

    // START LISTENING
    recognition.start();

    toast.success("Listening...");

    // GET RESULT
    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      // ADD VOICE TEXT TO NOTE
      setContent((prev) =>
        prev + " " + transcript
      );

      toast.success("Voice Added");
    };

    // HANDLE ERRORS
    recognition.onerror = (event) => {

      console.log(event.error);

      // IGNORE ABORTED
      if (event.error === "aborted") {
        return;
      }

      // NO SPEECH
      if (event.error === "no-speech") {

        toast.error(
          "No Voice Detected"
        );

        return;
      }

      // MICROPHONE BLOCKED
      if (event.error === "not-allowed") {

        toast.error(
          "Allow Microphone Permission"
        );

        return;
      }

      // OTHER ERRORS
      toast.error(
        "Voice Recognition Failed"
      );
    };

    // END
    recognition.onend = () => {

      recognition.stop();
    };
  };

  return (

    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-2xl mx-auto">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Voice Note
      </h1>

      {/* TEXTAREA */}
      <textarea
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        placeholder="Your voice note will appear here..."
        className="w-full h-60 border border-gray-300 rounded-xl p-4 outline-none resize-none"
      />

      {/* BUTTON */}
      <button
        onClick={startVoice}
        className="mt-5 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl flex items-center gap-3"
      >

        <FaMicrophone />

        Start Voice Note

      </button>

    </div>
  );
}

export default VoiceNote;