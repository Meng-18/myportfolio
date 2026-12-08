import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="px-6 md:px-16 py-12 border-t">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer */}
        <div
          className="flex flex-col md:flex-row
          justify-between gap-10 pb-10"
        >
          {/* Brand */}
          <div className="max-w-sm">
            <h2 className="text-2xl font-bold">
              MAK CHANLIMENG<span className="text-blue-500">.</span>
            </h2>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Building digital experiences through creativity and technology.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            <a
              href="https://github.com/Meng-18"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:hover:text-white hover:text-black transition"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://linkedin.com/in/mak-chanlimeng-49144a347"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:hover:text-white hover:text-black transition"
            >
              <FaLinkedinIn size={22} />
            </a>

            <a
              href="https://t.me/MAKCHANLIMENG"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:hover:text-white hover:text-black transition"
            >
              <FaTelegramPlane size={22} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div
          className="border-t border-gray-800 pt-6
          flex flex-col sm:flex-row justify-between
          items-center gap-4"
        >
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Mak Chanlimeng. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-gray-400
            hover:text-blue-400 transition text-sm"
          >
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
