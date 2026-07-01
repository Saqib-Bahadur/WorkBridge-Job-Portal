import { useEffect, useState } from "react";
import { getAllJobs } from "../services/jobService";
import {
  applyJob,
  getMyApplications,
} from "../services/applicationService";
import {
  MapPin,
  Building2,
  IndianRupee,
  Briefcase,
} from "lucide-react";
import { useOutletContext } from "react-router-dom";

const AllJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchJobs();
    fetchMyApplications();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getAllJobs();
      setJobs(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchMyApplications = async () => {
    try {
      const data = await getMyApplications(user._id);

      // Store only job ids
      const ids = data.map((app) => app.jobId._id);

      setAppliedJobs(ids);
    } catch (err) {
      console.log(err);
    }
  };

  const handleApply = async (jobId) => {
    try {
      await applyJob(jobId, user._id);

      alert("Applied Successfully");

      // Immediately update UI
      setAppliedJobs((prev) => [...prev, jobId]);
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };
  // Search Functionality
  const { search } = useOutletContext();
  const filteredJobs = jobs.filter((job) => {
  const keyword = search.toLowerCase();

  return (
    job.title.toLowerCase().includes(keyword) ||
    job.companyName.toLowerCase().includes(keyword) ||
    job.location.toLowerCase().includes(keyword)
  );
});

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Available Jobs
          </h1>

          <p className="text-gray-500 mt-2">
            Discover jobs that match your skills and apply with one click.
          </p>

        </div>

        <div className="mt-4 md:mt-0">

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">
            {filteredJobs.length} Jobs Available
          </span>

        </div>

      </div>

      {/* Empty State */}

      {filteredJobs.length === 0 ? (

        <div className="bg-white rounded-xl shadow-md p-12 text-center">

          <Briefcase
            size={60}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-2xl font-semibold text-gray-700">
            No Jobs Available
          </h2>

          <p className="text-gray-500 mt-2">
            Please check back later for new opportunities.
          </p>

        </div>

      ) : (

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">

          {filteredJobs.map((job) => (

            <div
              key={job._id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3">
                <h2 className="text-xl font-bold text-white">
                  {job.title}
                </h2>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3">

                <div className="flex items-center gap-2">
                  <Building2 size={17} className="text-blue-600" />
                  <span className="text-sm text-gray-700">
                    <strong>Company:</strong> {job.companyName}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={17} className="text-red-500" />
                  <span className="text-sm text-gray-700">
                    <strong>Location:</strong> {job.location}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <IndianRupee size={17} className="text-green-600" />
                  <span className="text-sm text-gray-700">
                    <strong>Salary:</strong> ₹{job.salary}
                  </span>
                </div>

                <p className="text-sm text-gray-600 line-clamp-2">
                  {job.description}
                </p>

                <hr />

                {appliedJobs.includes(job._id) ? (
                  <button
                    disabled
                    className="w-full bg-green-600 text-white py-2.5 rounded-lg font-medium cursor-not-allowed"
                  >
                    ✓ Applied Successfully
                  </button>
                ) : (
                  <button
                    onClick={() => handleApply(job._id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium transition duration-300"
                  >
                    Apply Now
                  </button>
                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default AllJobs;