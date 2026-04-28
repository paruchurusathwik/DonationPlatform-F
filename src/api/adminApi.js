import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export const getUsersAPI = async () => {
  return axios.get(
    `${API}/api/users`,
    {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    }
  );
};