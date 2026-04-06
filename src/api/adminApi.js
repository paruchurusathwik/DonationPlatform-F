import axios from "axios";

export const getUsersAPI = async () => {

 return axios.get(

 "http://localhost:8080/api/users",

 {

  headers:{

   Authorization:

   "Bearer " +

   localStorage.getItem("token")

  }

 }

 );

};