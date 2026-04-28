import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/donations`;

/* GET donations */
export const getDonationsAPI = () => {
  return axios.get(API_URL, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  });
};

/* ADD donation */
export const addDonationAPI = (donation) => {
  return axios.post(API_URL, donation, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  });
};

/* UPDATE donation status */
export const updateDonationStatus = (id, status) => {
  return axios.put(
    `${API_URL}/${id}`,
    { status },
    {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    }
  );
};