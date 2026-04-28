import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/auth`;

export const loginUser = async (data) => {
  return await axios.post(
    `${API_URL}/login`,
    data
  );
};