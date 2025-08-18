import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ toggleDarkMode, isDark }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50  flex justify-between items-center px-8 py-4 bg-primary dark:bg-gray-800 shadow text-gray-200 relative"
    >
      <h1 className="font-bold text-2xl">Fixyland</h1>

      <div className="flex gap-4 items-center">
        <ul className="hidden md:flex gap-6 items-center">
          <li>
            <Link to={"/"} className="px-2 py-1 hover:text-accent transition">
              Home
            </Link>
          </li>
          <li>
            <Link
              to={"/pages"}
              className="px-2 py-1 hover:text-accent transition"
            >
              Pages
            </Link>
          </li>
          <li>
            <Link
              to={"/services"}
              className="px-2 py-1 hover:text-accent transition"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to={"/blog"}
              className="px-2 py-1 hover:text-accent transition"
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              to={"/contact"}
              className="px-2 py-1 hover:text-accent transition"
            >
              Contact
            </Link>
          </li>
        </ul>
        {/* Toggle Button */}
        <button className="border px-3 py-1 rounded" onClick={toggleDarkMode}>
          {isDark ? "Light" : "Dark"}
        </button>

        <div className="lg:hidden flex items-center space-x-2">
          <button className="" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-primary dark:bg-gray-800 shadow-lg"
        >
          <ul className="flex flex-col gap-4 p-4">
            <li>
              <Link
                to={"/"}
                className="block py-2 px-4 hover:bg-gray-700 rounded"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to={"/pages"}
                className="block py-2 px-4 hover:bg-gray-700 rounded"
              >
                Pages
              </Link>
            </li>
            <li>
              <Link
                to={"/services"}
                className="block py-2 px-4 hover:bg-gray-700 rounded"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to={"/blog"}
                className="block py-2 px-4 hover:bg-gray-700 rounded"
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to={"/contact"}
                className="block py-2 px-4 hover:bg-gray-700 rounded"
              >
                Contact
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
