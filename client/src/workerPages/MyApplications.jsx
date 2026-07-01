import { useEffect, useState } from "react";
import { getMyApplications } from "../services/applicationService";
import {
  Briefcase,
  Building2,
  MapPin,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const MyApplications = () => {

  const [applications, setApplications] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    fetchApplications();

  }, []);

  const fetchApplications = async () => {

    try {

      const data = await getMyApplications(user._id);

      setApplications(data);

    } catch (err) {

      console.log(err);

    }

  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            My Applications
          </h1>

          <p className="text-gray-500 mt-2">
            Track the status of all the jobs you've applied for.
          </p>

        </div>

        <div className="mt-4 md:mt-0">

          <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">
            {applications.length} Applications
          </span>

        </div>

      </div>

      {/* Empty State */}

      {applications.length === 0 ? (

        <div className="bg-white rounded-xl shadow-md p-12 text-center">

          <Briefcase
            size={60}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-2xl font-semibold text-gray-700">
            No Applications Yet
          </h2>

          <p className="text-gray-500 mt-2">
            Apply for jobs to see your application history here.
          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {applications.map((application) => (

            <div
              key={application._id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 p-5"
            >

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                {/* Left Section */}

                <div>

                  <h2 className="text-xl font-bold text-gray-800 mb-3">
                    {application.jobId.title}
                  </h2>

                  <div className="space-y-2">

                    <div className="flex items-center gap-2 text-gray-600">

                      <Building2
                        size={18}
                        className="text-blue-600"
                      />

                      <span>{application.jobId.companyName}</span>

                    </div>

                    <div className="flex items-center gap-2 text-gray-600">

                      <MapPin
                        size={18}
                        className="text-red-500"
                      />

                      <span>{application.jobId.location}</span>

                    </div>

                  </div>

                </div>

                {/* Status */}

                <div>

                  {application.status === "selected" && (

                    <span className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">

                      <CheckCircle2 size={18} />

                      Selected

                    </span>

                  )}

                  {application.status === "pending" && (

                    <span className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">

                      <Clock3 size={18} />

                      Pending

                    </span>

                  )}

                  {application.status === "rejected" && (

                    <span className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold">

                      <XCircle size={18} />

                      Rejected

                    </span>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default MyApplications;