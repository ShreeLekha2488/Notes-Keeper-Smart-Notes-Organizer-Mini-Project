import React, { useState } from "react";

const AIPage = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const generateResponse = () => {
    if (!prompt) {
      setResponse("Please enter something...");
      return;
    }

    setResponse(`AI Response for: "${prompt}"`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">AI Assistant</h1>

      <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask AI anything..."
          className="w-full h-40 p-4 rounded-lg bg-slate-700 outline-none"
        />

        <button
          onClick={generateResponse}
          className="mt-4 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
        >
          Generate
        </button>

        {response && (
          <div className="mt-6 bg-slate-700 p-4 rounded-lg">
            {response}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPage;