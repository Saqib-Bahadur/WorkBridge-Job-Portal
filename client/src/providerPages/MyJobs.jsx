import { useEffect, useState } from "react";
import { getAllJobs, deleteJob } from "../services/jobService";
import {
  Briefcase,
  MapPin,
  IndianRupee,
  Trash2,
} from "lucide-react";

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const data = await getAllJobs();

      const myJobs = data.filter(
        (job) => job.providerId === user._id
      );

      setJobs(myJobs);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await deleteJob(id);
      loadJobs();
    } catch (err) {
      console.log(err);
    }
  };

  return (
<div className="max-w-6xl mx-auto p-4">
      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            My Jobs
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all the jobs you've posted.
          </p>

        </div>

        <div className="mt-4 md:mt-0">

          <span className="bg-emerald-100 text-emerald-700 px-5 py-2 rounded-full font-semibold">
            {jobs.length} Active Jobs
          </span>

        </div>

      </div>

      {/* Empty State */}

      {jobs.length === 0 ? (

        <div className="bg-white rounded-xl shadow-lg p-12 text-center">

          <Briefcase
            size={60}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-2xl font-semibold text-gray-700">
            No Jobs Posted Yet
          </h2>

          <p className="text-gray-500 mt-2">
            Create your first job posting to start hiring.
          </p>

        </div>

      ) : (

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {jobs.map((job) => (

            <div
              key={job._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >

              {/* Card Header */}

              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4">

                <h2 className="text-xl font-bold text-white">
                  {job.title}
                </h2>

              </div>

              {/* Card Body */}

              <div className="p-5 space-y-4">

                <div className="flex items-center gap-2 text-gray-700">

                  <MapPin
                    size={18}
                    className="text-red-500"
                  />

                  <span>{job.location}</span>

                </div>

                <div className="flex items-center gap-2 text-gray-700">

                  <IndianRupee
                    size={18}
                    className="text-green-600"
                  />

                  <span>₹ {job.salary}</span>

                </div>

                <p className="text-gray-600 line-clamp-3">
                  {job.description}
                </p>

                <button
                  onClick={() => handleDelete(job._id)}
                  className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg font-semibold transition"
                >

                  <Trash2 size={18} />

                  Delete Job

                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default MyJobs;