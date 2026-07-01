import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
  return (
    <>
    <Header/>
    {/* ================================== */}
    <section id='hero' className="bg-gradient-to-br from-white via-violet-50 to-purple-100 py-20">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-12 items-center">

      <div>

        <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full font-medium">
          🚀 India's Fast Growing Job Platform
        </span>

        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mt-6 leading-tight">
          Find Your
          <span className="text-violet-600"> Dream Job </span>
          Today
        </h1>

        <p className="text-xl text-gray-600 mt-6 leading-relaxed">
          Connect with top companies and discover
          opportunities that match your skills,
          experience, and career goals.
        </p>

        <div className="flex gap-4 mt-8">
          <button onClick={()=>{navigate("/login");}} className="bg-violet-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-violet-700 transition">
            Find Jobs
          </button>

          <button onClick={()=>{navigate("/login");}} className="border border-violet-600 text-violet-600 px-8 py-4 rounded-xl font-semibold hover:bg-violet-50">
            Post Jobs
          </button>
        </div>

      </div>

      <div className="relative">

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt=""
          className="rounded-3xl shadow-2xl"
        />

      </div>

    </div>

  </div>
</section>
{/* About */}
<section id="about" className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <span className="text-violet-600 font-semibold">
      ABOUT WORKBRIDGE
    </span>

    <h2 className="text-4xl font-bold text-gray-900 mt-3">
      Connecting Talent With Opportunity
    </h2>

    <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
      WorkBridge is a modern job portal designed for everyone. Whether you are
      a painter, Interior Designer, mechanical Engineer,electrical Engineer,front-end Engineer,
      teacher, Backend Engineer, lab assistant, software developer, or any skilled professional,
      WorkBridge helps you discover opportunities that match your abilities.
      Our mission is to bridge the gap between job seekers and employers by
      providing a simple, reliable, and accessible platform where talent meets
      opportunity.
    </p>

  </div>
</section>
{/* Jobs */}
<section id="jobs" className="py-20 bg-violet-50">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900">
        Jobs For Everyone
      </h2>

      <p className="text-gray-600 mt-3">
        Explore opportunities across different industries and professions.
      </p>
    </div>

    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

      {[
        "Interior Designer",
        "Mechanical Engineer ⚙️",
        "Electrical Engineer ⚡",
        "Lab Assistant 🧪  Teachers 📚",
        "Civil Engineer 🏗️",
        "Software Developer 💻",
        "Frontend Developer 🌐",
        "Backend Developer 🗄️",
      ].map((job) => (
        <div
          key={job}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition duration-300"
        >
          <h3 className="font-semibold text-lg text-gray-800">
            {job}
          </h3>

          <p className="text-gray-500 mt-2">
            Find verified opportunities.
          </p>
        </div>
      ))}

    </div>
  </div>
</section>
{/* Companies */}
<section id="companies" className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-900">
        Trusted By Top Companies
      </h2>

      <p className="text-gray-600 mt-3">
        Leading employers use WorkBridge to hire talented professionals.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        "Google",
        "Microsoft",
        "Infosys",
        "TCS",
        "Wipro",
        "Accenture",
        "Amazon",
        "Tech Mahindra",
      ].map((company) => (
        <div
          key={company}
          className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition"
        >
          <h3 className="text-xl font-bold text-violet-600">
            {company}
          </h3>

          <p className="text-gray-500 mt-2">
            Hiring Now
          </p>
        </div>
      ))}

    </div>

  </div>
</section>
{/**Stat */}
<section className="py-16 bg-white">

  <div className="max-w-6xl mx-auto">

    <div className="grid md:grid-cols-4 text-center gap-8">

      <div>
        <h2 className="text-4xl font-bold text-violet-600">
          50K+
        </h2>
        <p>Jobs Available</p>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-violet-600">
          15K+
        </h2>
        <p>Companies</p>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-violet-600">
          100K+
        </h2>
        <p>Job Seekers</p>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-violet-600">
          95%
        </h2>
        <p>Success Rate</p>
      </div>

    </div>

  </div>

</section>
{/* How work */}
<section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">
      <h2 className="text-4xl font-bold text-gray-900">
        How WorkBridge Works
      </h2>
    </div>

    <div className="grid md:grid-cols-4 gap-8">

      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <div className="text-5xl mb-4">👤</div>
        <h3 className="font-bold text-xl">
          Create Account
        </h3>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h3 className="font-bold text-xl">
          Search Jobs
        </h3>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <div className="text-5xl mb-4">📄</div>
        <h3 className="font-bold text-xl">
          Apply Easily
        </h3>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="font-bold text-xl">
          Get Hired
        </h3>
      </div>

    </div>

  </div>
</section>
    {/* ================================== */}
    <Footer/>
    </>
  )
}

export default Home;