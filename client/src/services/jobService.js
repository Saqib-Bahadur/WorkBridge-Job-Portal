import axios from "axios";

const API = "http://localhost:5000/api/jobs";

export const getAllJobs = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const createJob = async (jobData, token) => {
  const res = await axios.post(API, jobData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const deleteJob = async (id, token) => {
  const res = await axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};