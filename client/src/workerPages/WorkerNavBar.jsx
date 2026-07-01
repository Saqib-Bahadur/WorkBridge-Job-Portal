// export default WorkerNavbar;
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search, LogOut } from "lucide-react";

const WorkerNavbar = ({ search, setSearch }) => {
  const [userName, setUserName] = useState("Worker");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setUserName(user.name || user.fullName || user.username || "Worker");
    }
  }, []);

  // Empty Search Function
  const handleSearch = (e) => {
    e.preventDefault();
  };

  //Logout Functionality
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center gap-3">

            <div className="h-11 w-11 rounded-full bg-white text-blue-700 flex items-center justify-center font-bold text-xl shadow">
              W
            </div>

            <h1 className="text-2xl font-bold tracking-wide text-white">
              Worker Dashboard
            </h1>

          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">

            <Link
              to="/worker-dashboard/jobs"
              className="font-medium hover:text-yellow-300 transition"
            >
              All Jobs
            </Link>

            <Link
              to="/worker-dashboard/applications"
              className="font-medium hover:text-yellow-300 transition"
            >
              My Applications
            </Link>

          </div>

          {/* Search */}
          <form onSubmit={handleSearch}>

            <div className="relative">

              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-500"
              />

              <input
                type="text"
                placeholder="Search jobs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-72 rounded-full pl-10 pr-4 py-2 outline-none text-gray-700 bg-white focus:ring-2 focus:ring-yellow-400"
              />

            </div>

          </form>

          {/*User*/}
          {/* User + Logout */}

          <div className="flex items-center gap-5">

            <div className="flex items-center gap-3">

              <div className="bg-white rounded-full h-11 w-11 flex items-center justify-center shadow">

                <span className="text-blue-700 text-lg font-bold uppercase">
                  {userName?.charAt(0)}
                </span>

              </div>

              <div>

                <p className="text-xs text-gray-200">
                  Welcome
                </p>

                <p className="font-semibold text-white">
                  {userName}
                </p>

              </div>

            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition text-white font-medium shadow"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default WorkerNavbar;