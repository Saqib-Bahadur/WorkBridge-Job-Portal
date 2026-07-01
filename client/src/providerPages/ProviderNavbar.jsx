import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";

const ProviderNavbar = () => {
  const [userName, setUserName] = useState("Provider");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setUserName(
        user.name ||
        user.fullName ||
        user.username ||
        "Provider"
      );
    }
  }, []);

  // Logout Functionality
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-700 via-blue-700 to-blue-600 shadow-lg">

      <div className="max-w-7xl mx-auto px-5">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="h-11 w-11 rounded-full bg-white text-indigo-700 flex items-center justify-center font-bold text-xl shadow">
              P
            </div>

            <div>

              <h1 className="text-2xl font-bold text-white tracking-wide">
                Provider Dashboard
              </h1>

              <p className="text-xs text-blue-100">
                Manage Jobs & Applicants
              </p>

            </div>

          </div>

          {/* Navigation */}

          <div className="flex items-center gap-8 font-medium">

            <Link
              to="/provider-dashboard/myjobs"
              className="hover:text-yellow-300 transition duration-300"
            >
              My Jobs
            </Link>

            <Link
              to="/provider-dashboard/create-job"
              className="hover:text-yellow-300 transition duration-300"
            >
              Create Job
            </Link>

            <Link
              to="/provider-dashboard/applicants"
              className="hover:text-yellow-300 transition duration-300"
            >
              Applicants
            </Link>

          </div>

          {/* User + Logout */}

          <div className="flex items-center gap-5">

            <div className="flex items-center gap-3">

              <div className="bg-white rounded-full h-11 w-11 flex items-center justify-center shadow">

                <span className="text-blue-700 text-lg font-bold uppercase">
                  {userName?.charAt(0)}
                </span>

              </div>

              <div>

                <p className="text-xs text-blue-100">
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

export default ProviderNavbar;