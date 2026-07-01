import React from "react";
import { Link } from "react-router-dom";

const Header = ({ user }) => {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="bg-white border-b border-violet-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="bg-violet-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg">
              W
            </div>

            <h1 className="text-xl font-bold text-gray-800">
              WorkBridge
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">

            <button
              onClick={() => scrollToSection("hero")}
              className="text-gray-600 hover:text-violet-600 font-medium"
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-600 hover:text-violet-600 font-medium"
            >
              About
            </button>

            <button
              onClick={() => scrollToSection("jobs")}
              className="text-gray-600 hover:text-violet-600 font-medium"
            >
              Jobs
            </button>

            <button
              onClick={() => scrollToSection("companies")}
              className="text-gray-600 hover:text-violet-600 font-medium"
            >
              Companies
            </button>

          </nav>

          {/* User Section */}
          {user ? (
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center font-semibold text-violet-700">
                {user.name?.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="font-medium text-gray-800">
                  {user.name}
                </p>

                <p className="text-xs text-gray-500">
                  {user.role}
                </p>
              </div>

            </div>
          ) : (
            <div className="flex items-center gap-3">

              <Link
                to="/login"
                className="px-4 py-2 text-violet-600 font-medium hover:bg-violet-50 rounded-lg"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700"
              >
                Sign Up
              </Link>

            </div>
          )}

        </div>
      </div>
    </header>
  );
};

export default Header;