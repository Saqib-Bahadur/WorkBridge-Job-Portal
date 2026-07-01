// components/JobCard.jsx

const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-lg shadow p-5">

      <h2 className="text-xl font-bold">
        {job.title}
      </h2>

      <p>
        <b>Company:</b> {job.companyName}
      </p>

      <p>
        <b>Location:</b> {job.location}
      </p>

      <p>
        <b>Salary:</b> ₹{job.salary}
      </p>

      <p className="my-3">
        {job.description}
      </p>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Apply
      </button>

    </div>
  );
};

export default JobCard;