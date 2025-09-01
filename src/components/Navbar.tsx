import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { FiMenu, FiSearch } from "react-icons/fi";
import logo from "../assets/images/logo.png";

type ApiProps = {
  setSearchTerm: (term: string) => void;
  setGenreId: (id: number | null) => void;
};

function Navbar({ setSearchTerm, setGenreId }: ApiProps) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: "Home", path: "/", id: 0 },
    { name: "Action", path: "/action", id: 28 },
    { name: "Romantic", path: "/romantic", id: 10749 },
    { name: "Comedy", path: "/comedia", id: 35 },
    { name: "Favorite", path: "/favorite", id: null },
  ];

  useEffect(() => {
    const savedName = localStorage.getItem("userName");
    if (savedName) setUserName(savedName);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userName");
    setUserName(null);
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto sm:px-6">
        <div className="flex justify-between h-16 items-center">
          <div
            onClick={() => {
              navigate("/");
              setGenreId(0);
              setSearchTerm("");
            }}
            className="flex items-center cursor-pointer select-none"
          >
            <img
              src={logo}
              alt="Logo"
              className="h-[100px] w-[100px] rounded-2xl"
            />
            <span className="font-bold text-red-800 tracking-wide">
              Creative
            </span>
          </div>

          <div className="hidden sm:flex gap-10 font-semibold text-lg tracking-wide">
            {navLinks.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  setGenreId(item.id);
                  setSearchTerm("");
                  setMobileMenuOpen(false);
                }}
                className="hover:text-red-400 transition uppercase"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4 relative">
            <div className="hidden sm:flex items-center bg-indigo-600/30 rounded-full px-3 py-1 transition w-72 focus-within:ring-2 ring-red-400">
              <FiSearch className="text-red-400 text-xl" />
              <input
                type="text"
                placeholder="Search movies..."
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setGenreId(null);
                }}
                className="bg-transparent outline-none ml-2 placeholder:text-indigo-200 text-white w-full"
              />
            </div>

            {!userName && (
              <button
                onClick={() => navigate("/signin")}
                className="bg-red-500 hover:bg-red-600 transition text-white px-5 py-2 rounded-full font-semibold shadow-md"
              >
                SIGN IN
              </button>
            )}

            {userName && (
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="px-4 py-2 rounded-full hover:bg-red-600 transition shadow-md flex items-center justify-center text-white font-semibold"
                >
                  {userName}
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-indigo-900 rounded-md shadow-lg py-2 text-sm z-50 ring-1 ring-red-400">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-5 py-2 hover:bg-red-500 transition rounded-md"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden text-white text-3xl p-2 rounded-md hover:bg-red-600 transition"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
