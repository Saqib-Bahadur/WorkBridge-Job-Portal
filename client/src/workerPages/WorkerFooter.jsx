// components/Footer.jsx

const WorkerFooter = () => {
  return (
  <footer className="bg-gradient-to-r from-gray-900 via-slate-900 to-gray-800 text-gray-300 border-t border-gray-700">

  <div className="max-w-7xl mx-auto px-5 py-3">

    <div className="flex flex-col md:flex-row items-center justify-between gap-3">

      {/* Website Name */}
      <div>
        <h2 className="text-xl font-bold text-white">
          WorkBridge
        </h2>
        <p className="text-sm text-gray-400">
          Connecting Skilled Workers with Trusted Employers.
        </p>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-400">
        © {new Date().getFullYear()} WorkBridge. All Rights Reserved.
      </div>

      {/* Developer */}
      <div className="text-sm">
        Developed with ❤️ by{" "}
        <span className="font-semibold text-blue-400 hover:text-blue-300 transition">
          Saqib Bahadur
        </span>
      </div>

    </div>

  </div>

</footer>
  );
};

export default WorkerFooter;