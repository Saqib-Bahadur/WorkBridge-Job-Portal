import React from "react";

const Footer = () => {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div
              onClick={() => scrollToSection("hero")}
              className="flex items-center gap-2 mb-4 cursor-pointer"
            >
              <div className="bg-violet-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                W
              </div>

              <h2 className="text-2xl font-bold text-white">
                WorkBridge
              </h2>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Connecting talent with opportunity.
              Helping job seekers and employers
              build successful careers together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="hover:text-violet-400 transition"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-violet-400 transition"
                >
                  About
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("jobs")}
                  className="hover:text-violet-400 transition"
                >
                  Jobs
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("companies")}
                  className="hover:text-violet-400 transition"
                >
                  Companies
                </button>
              </li>

            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Support
            </h3>

            <ul className="space-y-3">
              <li className="hover:text-violet-400 cursor-pointer transition">
                Help Center
              </li>

              <li className="hover:text-violet-400 cursor-pointer transition">
                Privacy Policy
              </li>

              <li className="hover:text-violet-400 cursor-pointer transition">
                Terms & Conditions
              </li>

              <li className="hover:text-violet-400 cursor-pointer transition">
                Contact Us
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Contact
            </h3>

            <p className="hover:text-violet-400 transition">
              saqibbahadur2361@gmail.com
            </p>

            <p className="mt-2 hover:text-violet-400 transition">
              +91 9175737317
            </p>

            <div className="flex gap-3 mt-5">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-violet-600 transition"
              >
                f
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-violet-600 transition"
              >
                in
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-violet-600 transition"
              >
                X
              </a>

            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 WorkBridge. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;