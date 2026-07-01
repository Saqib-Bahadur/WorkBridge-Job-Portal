import axios from "axios";

const API = "http://localhost:5000/api/applications";

export const applyJob = async (jobId, userId) => {

  const res = await axios.post(
    `${API}/apply/${jobId}`,
    {
      userId,
    }
  );

  return res.data;
};

export const getMyApplications = async (userId) => {

  const res = await axios.get(
    `${API}/my-applications`,
    {
      params: {
        userId,
      },
    }
  );

  return res.data;
};