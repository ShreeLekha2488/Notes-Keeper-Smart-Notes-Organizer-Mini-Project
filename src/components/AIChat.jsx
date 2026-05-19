// src/components/AIChat.jsx

import { useState } from "react";

const AIChat = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const askAI = () => {
    if (!message) return;

    setResponse(`AI Response: ${message}`);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <textarea
        placeholder="Ask AI anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border p-3 rounded-lg h-32"
      />

      <button
        onClick={askAI}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-4"
      >
        Ask AI
      </button>

      {response && (
        <div className="bg-gray-100 p-4 rounded-lg mt-5">
          {response}
        </div>
      )}
    </div>
  );
};

export default AIChat;