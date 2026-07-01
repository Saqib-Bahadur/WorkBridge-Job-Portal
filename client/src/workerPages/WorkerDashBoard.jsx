// pages/WorkerDashboard.jsx

import { Outlet } from "react-router-dom";
import WorkerNavbar from "./WorkerNavBar";
import WorkerFooter from "./WorkerFooter";
import { useState } from "react";

const WorkerDashboard = () => {
const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <WorkerNavbar
          search={search}
          setSearch={setSearch}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 pt-24 p-6">
        <Outlet context={{ search }} />
      </main>

      {/* Normal Footer */}
      <WorkerFooter />

    </div>
  );
};

export default WorkerDashboard;