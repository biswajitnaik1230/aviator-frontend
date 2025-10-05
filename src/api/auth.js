import axios from "axios";

const BASE_URL = "https://aviatorcrass.onrender.com/api/auth";

export const registerUser = async (name, email, password) => {
  const res = await axios.post(`${BASE_URL}/register`, { name, email, password });
  return res.data;
};

export const loginUser = async (email, password) => {
  const res = await axios.post(`${BASE_URL}/login`, { email, password });
  return res.data;
};

export const getProfile = async (token) => {
  const res = await axios.get(`${BASE_URL.replace("/auth","")}/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
