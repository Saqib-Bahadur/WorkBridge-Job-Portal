import { useState } from "react";
import { createJob } from "../services/jobService";

const CreateJob = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    title: "",
    category: "",
    companyName: "",
    location: "",
    salary: "",
    description: "",
    providerId: user._id,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createJob(form);

      alert("Job Created Successfully!");

      setForm({
        title: "",
        category: "",
        companyName: "",
        location: "",
        salary: "",
        description: "",
        providerId: user._id,
      });
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="py-8">

  <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">

    {/* Header */}

    <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">

      <h1 className="text-2xl font-bold text-white">
        Create New Job
      </h1>

      <p className="text-blue-100 text-sm mt-1">
        Publish a new opportunity and connect with skilled workers.
      </p>

    </div>

    {/* Form */}

    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-5 p-6"
    >

      {/* Job Title */}

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Job Title
        </label>

        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="React Developer"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

      </div>

      {/* Category */}

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Category
        </label>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="">Select Category</option>
          <option>Software Development</option>
          <option>Web Development</option>
          <option>Mobile Development</option>
          <option>UI/UX Design</option>
          <option>Digital Marketing</option>
          <option>Sales</option>
          <option>Customer Support</option>
          <option>Finance</option>
          <option>Human Resources</option>
          <option>Construction</option>
          <option>Electrician</option>
          <option>Plumber</option>
          <option>Driver</option>
          <option>Cook</option>
          <option>Cleaner</option>
          <option>Other</option>
        </select>

      </div>

      {/* Company */}

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Company Name
        </label>

        <input
          type="text"
          name="companyName"
          value={form.companyName}
          onChange={handleChange}
          placeholder="ABC Pvt Ltd"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

      </div>

      {/* Location */}

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Location
        </label>

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Pune, Maharashtra"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

      </div>

      {/* Salary */}

      <div>

        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Salary (₹)
        </label>

        <input
          type="number"
          name="salary"
          value={form.salary}
          onChange={handleChange}
          placeholder="25000"
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

      </div>

      {/* Empty space to balance layout */}

      <div></div>

      {/* Description */}

      <div className="md:col-span-2">

        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Job Description
        </label>

        <textarea
          rows="3"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe responsibilities, skills, requirements and benefits..."
          required
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
        />

      </div>

      {/* Button */}

      <div className="md:col-span-2">

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white py-2.5 rounded-lg font-semibold transition duration-300"
        >
          Create & Publish Job
        </button>

      </div>

    </form>

  </div>

</div>
  );
};

export default CreateJob;