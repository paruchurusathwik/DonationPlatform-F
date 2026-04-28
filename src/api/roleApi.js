import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/roles`;

export const registerUser = (user) =>
  axios.post(API_URL, user);

export const getRoles = () =>
  axios.get(API_URL);

export const addRole = (role) =>
  axios.post(API_URL, role);

export const deleteRole = (id) =>
  axios.delete(`${API_URL}/${id}`);