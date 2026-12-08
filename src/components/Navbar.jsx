import { useState, useEffect, useRef } from "react";
import tlogo from "../assets/mylogonobg.png";
import selogo from "../assets/logopnghgsadf.png";
import "./css/navbar.css";
import ThemeToggle from "./ThemeToggle";

function Navbar({ darkMode, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => {
    setIsOpen(false);
  };
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div
        ref={menuRef}
        className="
        nav-bar
        top-0
        left-0
        z-10
        w-full
        h-15
        flex
        justify-between
        items-center
        text-center 
        px-5
        md:px-40
        fixed
        bg-white
        dark:bg-[#212529]
        "
      >
        {/* Mobile Menu */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
        {isOpen && (
          <ul className="absolute top-11 left-0 w-full bg-white dark:bg-[#212529]  shadow-lg flex flex-col gap-4 p-5 md:hidden">
            <li>
              <a href="#home" onClick={closeMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="#project" onClick={closeMenu}>
                Project
              </a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>
                Get In Touch
              </a>
            </li>
          </ul>
        )}

        <a href="" className="pl-4">
          <img src={darkMode ? selogo : tlogo} alt="" className="w-30" />
        </a>

        {/*Desktop Menu*/}
        <ul className="list-bar hidden md:flex justify-center items-center gap-6">
          <li className="nav-home cursor-pointer">
            <a href="#home">Home</a>
          </li>
          <li className="nav-project cursor-pointer">
            <a href="#project">Project</a>
          </li>
          <li className="nav-about cursor-pointer">
            <a href="#about">About</a>
          </li>
        </ul>

        <div className="flex items-center gap-3 h-16">
          <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
          <button className="text-sm cursor-pointer w-30 h-10 hidden md:flex items-center justify-center rounded-2xl transition-colors duration-700 hover:bg-gray-900 hover:text-white dark:hover:text-black dark:hover:bg-mauve-100">
            Get In Touch
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
