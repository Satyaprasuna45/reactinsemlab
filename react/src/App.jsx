import React, { useState, useEffect } from "react";
import "./App.css"; // create styles for light/dark themes

function App() {
  // Step 1: Load theme from localStorage or default to light
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Step 2: Apply the theme to the document body and save it in localStorage
  useEffect(() => {
    document.body.className = theme; // Apply theme class
    localStorage.setItem("theme", theme); // Save preference
  }, [theme]);

  // Step 3: Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="App">
      <h1>{theme === "light" ? "🌞 Light Mode" : "🌙 Dark Mode"}</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default App;