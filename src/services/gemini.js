export const fetchGeminiWithHistory = async (message) => {
  try {
    const API_KEY = "AIzaSyAOl9k_GExtiX4Y4zBOECKorZDUEYo5abI";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: message }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log("FULL RESPONSE:", data);

    if (!response.ok) {
      return "❌ API Error: " + JSON.stringify(data);
    }

    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

  } catch (error) {
    console.error("FETCH ERROR:", error);
    return "⚠️ Network error";
  }
};