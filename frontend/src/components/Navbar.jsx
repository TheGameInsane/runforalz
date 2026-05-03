import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
      setMenuOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/store", label: "Merch Store" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a1a]/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 no-underline" onClick={() => setMenuOpen(false)}>
          <span className="text-2xl">🏃</span>
          <span className="font-[family-name:var(--font-family-display)] text-lg font-extrabold text-white">
            Run<span className="bg-gradient-to-r from-brand-500 to-blue-500 bg-clip-text text-transparent">forAlz</span>
          </span>
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[2px] bg-white rounded transition-all ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block w-6 h-[2px] bg-white rounded transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[2px] bg-white rounded transition-all ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>

        {/* Links */}
        <div className={`
          flex items-center gap-2
          max-md:fixed max-md:top-[68px] max-md:left-0 max-md:right-0 max-md:flex-col max-md:p-6
          max-md:bg-[#0a0a1a]/95 max-md:backdrop-blur-xl max-md:border-b max-md:border-white/[0.08]
          max-md:transition-all max-md:duration-300
          ${menuOpen ? "max-md:translate-y-0 max-md:opacity-100" : "max-md:-translate-y-[120%] max-md:opacity-0 max-md:pointer-events-none"}
        `}>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all no-underline max-md:w-full max-md:text-center
                ${location.pathname === l.to
                  ? "text-brand-400 bg-white/[0.06]"
                  : "text-gray-400 hover:text-white hover:bg-white/[0.04]"}`}
            >
              {l.label}
            </Link>
          ))}

          {isAuthenticated ? (
            <div className="flex items-center gap-3 ml-2 max-md:ml-0 max-md:justify-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-brand-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-300 bg-white/[0.06] border border-white/[0.08] hover:border-brand-500 transition-all cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-600/20 transition-all no-underline"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
