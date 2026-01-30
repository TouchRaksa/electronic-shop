import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import darkIcon from "../assets/Image/icon/dark.svg";
import optionIcon from "../assets/Image/icon/option.svg";
import back from "../assets/Image/icon/back.svg";

function Navbar({ search, setSearch }) {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [categories, setCategories] = useState([]);
  const menuRef = useRef(null);

  /* ---------------- DARK MODE ---------------- */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  /* ---------------- LOAD CATEGORIES ---------------- */
  const loadCategories = () => {
    const stored = JSON.parse(localStorage.getItem("categories")) || [];
    setCategories(stored);
  };

  useEffect(() => {
    loadCategories();
    window.addEventListener("categoriesUpdated", loadCategories);
    window.addEventListener("storage", loadCategories);
    return () => {
      window.removeEventListener("categoriesUpdated", loadCategories);
      window.removeEventListener("storage", loadCategories);
    };
  }, []);

  /* ---------------- CLICK OUTSIDE ---------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------------- SEARCH HANDLER ---------------- */
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/productsearch?q=${encodeURIComponent(search)}`);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full bg-gray-400 dark:bg-gray-800 text-black dark:text-white py-3 px-5 flex items-center justify-between z-50 shadow-md">
      {/* LEFT SIDE */}
      <div className="relative flex items-center space-x-4" ref={menuRef}>
        {/* MENU ICON */}
        <img
          src={optionIcon}
          alt="Options"
          onClick={() => setShowMenu(!showMenu)}
          className={`w-6 h-6 cursor-pointer hover:scale-110 transition ${
            darkMode ? "filter brightness-0 invert" : ""
          }`}
        />

        {/* DROPDOWN MENU */}
        {showMenu && (
          <div className="absolute top-[60px] left-[-20px] bg-gray-300 dark:bg-gray-800 shadow-lg rounded-lg w-44 py-2 z-50">
            {categories.length === 0 ? (
              <p className="px-4 py-2 text-sm text-gray-500">No categories</p>
            ) : (
              categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  onClick={() => setShowMenu(false)}
                  className="block px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  {cat.name}
                </Link>
              ))
            )}
          </div>
        )}

        {/* BACK BUTTON */}
        <img
          src={back}
          alt="Back"
          onClick={() => navigate(-1)}
          className="w-5 h-5 cursor-pointer hover:scale-110 transition"
        />

        {/* SEARCH INPUT */}
        <input
          type="text"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          className="
            px-3 py-2 rounded-lg
            bg-gray-100 dark:bg-gray-700
            text-black dark:text-white
            border border-gray-300 dark:border-gray-600
            w-[200px] sm:w-[220px] md:w-[350px] lg:w-[500px]
            focus:outline-none focus:ring-2 focus:ring-orange-400
          "
        />
      </div>

      {/* RIGHT SIDE */}
      <nav className="flex items-center space-x-4">
        <Link to="/contect" className="hover:text-orange-400 font-medium">Contact</Link>
        <Link to="/login" className="hover:text-orange-400 font-medium">Login</Link>
        <img
          src={darkIcon}
          alt="Dark mode"
          onClick={() => setDarkMode(!darkMode)}
          className="w-6 h-6 cursor-pointer hover:scale-110 transition"
        />
      </nav>
    </div>
  );
}

export default Navbar;
