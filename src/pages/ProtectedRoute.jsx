import { Navigate } from "react-router-dom";

export default function ProtectedRoute({

 children,
 allowedRole

}){

 const isLoggedIn =
 localStorage.getItem("loggedIn");

 const role =
 localStorage.getItem("role");


 /* not logged in */

 if(!isLoggedIn){

  return <Navigate to="/login" />;

 }


 /* role mismatch */

 if(allowedRole && role !== allowedRole){

  return <Navigate to="/" />;

 }


 return children;

}