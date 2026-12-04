import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Aos from "aos";
import "aos/dist/aos.css";

function App() {
  // Load saved theme from localStorage
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // Save theme whenever it changes
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white text-black dark:bg-[#212529] dark:text-white transition-colors duration-300">
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

        <Home />
      </div>
    </div>
  );
}

export default App;
