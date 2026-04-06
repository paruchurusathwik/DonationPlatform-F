import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Donor from "./pages/Donor";
import Recipient from "./pages/Recipient";
import Logistics from "./pages/Logistics";
import Admin from "./pages/Admin";

import ProtectedRoute from "./pages/ProtectedRoute";

export default function App(){

 return(

 <BrowserRouter>

 <Routes>

 {/* PUBLIC */}

 <Route path="/" element={<Home />} />

 <Route
  path="/login"
  element={<Login />}
 />

 <Route
  path="/register"
  element={<Register />}
 />


 {/* PROTECTED */}

 <Route
  path="/donor"
  element={
   <ProtectedRoute allowedRole="DONOR">
    <Donor/>
   </ProtectedRoute>
  }
 />

 <Route
  path="/recipient"
  element={
   <ProtectedRoute allowedRole="RECIPIENT">
    <Recipient/>
   </ProtectedRoute>
  }
 />

 <Route
  path="/logistics"
  element={
   <ProtectedRoute allowedRole="LOGISTICS">
    <Logistics/>
   </ProtectedRoute>
  }
 />

 <Route
  path="/admin"
  element={
   <ProtectedRoute allowedRole="ADMIN">
    <Admin/>
   </ProtectedRoute>
  }
 />

 </Routes>

 </BrowserRouter>

 );

}