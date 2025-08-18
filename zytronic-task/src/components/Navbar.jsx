import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Navbar = ({ toggleDarkMode, isDark }) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex justify-between items-center px-8 py-4 bg-primary dark:bg-gray-800 shadow text-gray-200"
    >
      <h1 className="font-bold text-2xl">Fixyland</h1>

      <div className="flex gap-4 items-center">
        <ul className="hidden md:flex gap-6">
          <Link to={'/'}>Home</Link>
          <Link to={'/pages'}>Pages</Link>
          <Link to={'/services'}>Services</Link>
          <Link to={'/blog'}>Blog</Link>
          <Link to={'/contact'}>Contact</Link>
        </ul>

        {/* Toggle Button */}
        <button
          className="border px-3 py-1 rounded"
          onClick={toggleDarkMode}
        >
          {isDark ? "Light" : "Dark"}
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
