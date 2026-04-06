import axios from "axios";

const API_URL =
"http://localhost:8080/api/auth";

export const loginUser = async (data) => {

 return await axios.post(

  `${API_URL}/login`,
  data

 );

};