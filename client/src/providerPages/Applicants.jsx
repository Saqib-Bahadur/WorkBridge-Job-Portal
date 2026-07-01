import {
  Users,
  User,
  Mail,
  MapPin,
  Phone,
  Briefcase,
} from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

const Applicants = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [applicants, setApplicants] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");

      const myJobs = res.data.filter(
        (job) => job.providerId === user._id
      );

      setJobs(myJobs);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      setSelectedJob(jobId);

      const res = await axios.get(
        `http://localhost:5000/api/applications/applicants/${jobId}`
      );

      setApplicants(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/applications/status/${applicationId}`,
        {
          status,
        }
      );

      alert("Status Updated");

      fetchApplicants(selectedJob);
    } catch (err) {
      console.log(err);
      alert("Failed to update status");
    }
  };

 return (
  <div className="max-w-6xl mx-auto p-4">

    {/* Header */}

    <div className="flex flex-col md:flex-row justify-between items-center mb-8">

      <div>

        <h1 className="text-4xl font-bold text-gray-800">
          Applicants
        </h1>

        <p className="text-gray-500 mt-2">
          View and manage applicants for your job postings.
        </p>

      </div>

      <div className="mt-4 md:mt-0">

        <span className="bg-violet-100 text-violet-700 px-5 py-2 rounded-full font-semibold">
          {applicants.length} Applicants
        </span>

      </div>

    </div>

    {/* Job Selector */}

    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 mb-8">

      <label className="block font-semibold text-gray-700 mb-3">
        Select Job
      </label>

      <select
        onChange={(e) => fetchApplicants(e.target.value)}
        value={selectedJob}
        className="w-full md:w-96 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-violet-500 outline-none"
      >
        <option value="">
          Choose a Job
        </option>

        {jobs.map((job) => (

          <option
            key={job._id}
            value={job._id}
          >
            {job.title}
          </option>

        ))}

      </select>

    </div>

    {/* Empty State */}

    {!selectedJob ? (

      <div className="bg-white rounded-2xl shadow-md p-12 text-center">

        <Briefcase
          size={60}
          className="mx-auto text-gray-400 mb-4"
        />

        <h2 className="text-2xl font-semibold text-gray-700">
          Select a Job
        </h2>

        <p className="text-gray-500 mt-2">
          Choose one of your jobs to view applicants.
        </p>

      </div>

    ) : applicants.length === 0 ? (

      <div className="bg-white rounded-2xl shadow-md p-12 text-center">

        <Users
          size={60}
          className="mx-auto text-gray-400 mb-4"
        />

        <h2 className="text-2xl font-semibold text-gray-700">
          No Applicants Yet
        </h2>

        <p className="text-gray-500 mt-2">
          No one has applied for this job yet.
        </p>

      </div>

    ) : (

      <div className="grid lg:grid-cols-2 gap-6">

        {applicants.map((app) => (

          <div
            key={app._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1"
          >

            {/* Card Header */}

            <div className="bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-4">

              <div className="flex justify-between items-center">

                <h2 className="text-xl font-bold text-white flex items-center gap-2">

                  <User size={22} />

                  {app.userId.name}

                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold text-white
                    ${
                      app.status === "selected"
                        ? "bg-green-600"
                        : app.status === "rejected"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                >
                  {app.status}
                </span>

              </div>

            </div>

            {/* Card Body */}

            <div className="p-5 space-y-4">

              <div className="flex items-center gap-3">

                <Mail
                  size={18}
                  className="text-violet-600"
                />

                <span>{app.userId.email}</span>

              </div>

              <div className="flex items-center gap-3">

                <MapPin
                  size={18}
                  className="text-red-500"
                />

                <span>{app.userId.city}</span>

              </div>

              <div className="flex items-center gap-3">

                <Phone
                  size={18}
                  className="text-green-600"
                />

                <span>{app.userId.phone}</span>

              </div>

              <hr />

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Update Status
                </label>

                <select
                  value={app.status}
                  onChange={(e) =>
                    updateStatus(app._id, e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-violet-500 outline-none"
                >
                  <option value="pending">
                    Pending
                  </option>

                  <option value="selected">
                    Selected
                  </option>

                  <option value="rejected">
                    Rejected
                  </option>

                </select>

              </div>

            </div>

          </div>

        ))}

      </div>

    )}

  </div>
);
}
export default Applicants;