import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/users`;

export const registerUser = (user) => {
  return axios.post(API_URL, user);
};