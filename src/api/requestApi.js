import axios from "axios";

const API_URL =
"http://localhost:8080/api/requests";


/* GET requests */

export const getRequestsAPI = () => {

 return axios.get(

  API_URL,

  {

   headers:{

    Authorization:

    "Bearer " +

    localStorage.getItem("token")

   }

  }

 );

};



/* ADD request */

export const addRequestAPI = (data) => {

 return axios.post(

  API_URL,

  data,

  {

   headers:{

    Authorization:

    "Bearer " +

    localStorage.getItem("token")

   }

  }

 );

};



/* UPDATE request status */

export const updateRequestStatus = (id,status) => {

 return axios.put(

  `${API_URL}/${id}`,

  { status },

  {

   headers:{

    Authorization:

    "Bearer " +

    localStorage.getItem("token")

   }

  }

 );

};