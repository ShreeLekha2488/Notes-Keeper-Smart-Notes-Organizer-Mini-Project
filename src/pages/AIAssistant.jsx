// src/pages/AIAssistant.jsx

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import { fetchGeminiWithHistory } from "../services/gemini";

const AIAssistant = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

const sendMessage = async () => {
  if (!message.trim()) return;

  const userMessage = {
    sender: "You",
    text: message
  };

  const updatedChat = [...chat, userMessage];
  setChat(updatedChat);

  try {
    const reply = await fetchGeminiWithHistory(message, updatedChat);

    const aiMessage = {
      sender: "AI",
      text: reply
    };

    setChat((prev) => [...prev, aiMessage]);

  } catch (error) {
    console.error(error);

    setChat((prev) => [
      ...prev,
      { sender: "AI", text: "Error getting response 😢" }
    ]);
  }

  setMessage("");
};

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-[260px] w-full p-6">
        <TopNavbar />

        <h1 className="text-3xl font-bold mb-6">AI Assistant</h1>

        <div className="bg-white rounded-2xl shadow-md p-5 h-[70vh] flex flex-col">

          {/* CHAT AREA */}
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {chat.length === 0 && (
              <p className="text-gray-400 text-center mt-10">
                Start chatting with AI...
              </p>
            )}

            {chat.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl max-w-[70%] ${
                  msg.sender === "You"
                    ? "bg-blue-600 text-white ml-auto"
                    : "bg-gray-200 text-black"
                }`}
              >
                <p className="font-bold mb-1">{msg.sender}</p>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          {/* INPUT AREA */}
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 border rounded-xl px-4 py-3 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-6 rounded-xl"
            >
              Send
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AIAssistant;