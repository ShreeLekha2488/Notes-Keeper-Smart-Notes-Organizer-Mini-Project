import { useState } from "react";

function ThemeToggle() {

  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {

    if (darkMode) {

      document.documentElement.classList.remove("dark");
    }
    else {

      document.documentElement.classList.add("dark");
    }

    setDarkMode(!darkMode);
  };

  return (

    <button
      onClick={toggleTheme}
      className="bg-black text-white px-5 py-3 rounded-xl"
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default ThemeToggle;