import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {
  const { theme, setTheme, user } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "Pricing", path: "/pricing" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 dark:border-[#80609F]/25 bg-white/80 dark:bg-[#161318]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
            alt="QuickGPT"
            className="h-8 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`transition-colors ${
                isActive(item.path)
                  ? "text-purple-600 dark:text-primary font-semibold"
                  : "text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-gray-200 dark:border-white/15 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <img
              src={assets.theme_icon}
              alt=""
              className="w-4 h-4 not-dark:invert"
            />
          </button>

          {user ? (
            <button
              onClick={() => navigate("/")}
              className="px-5 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer"
            >
              Dashboard
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-primary transition-colors"
              >
                Login
              </Link>
              <button
                onClick={() => navigate("/login")}
                className="px-5 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-gray-200 dark:border-white/15 cursor-pointer"
          >
            <img
              src={assets.theme_icon}
              alt=""
              className="w-4 h-4 not-dark:invert"
            />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-gray-200 dark:border-white/15 cursor-pointer"
          >
            <img
              src={mobileOpen ? assets.close_icon : assets.menu_icon}
              alt=""
              className="w-5 h-5 not-dark:invert"
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-[#80609F]/25 bg-white dark:bg-[#161318] px-4 py-4 space-y-3">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 text-sm font-medium ${
                isActive(item.path)
                  ? "text-purple-600 dark:text-primary"
                  : "text-gray-700 dark:text-gray-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-200 dark:border-white/10 flex flex-col gap-2">
            {user ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/");
                }}
                className="w-full py-2.5 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] cursor-pointer"
              >
                Dashboard
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/login");
                }}
                className="w-full py-2.5 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-[#A456F7] to-[#3D81F6] cursor-pointer"
              >
                Get Started
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
