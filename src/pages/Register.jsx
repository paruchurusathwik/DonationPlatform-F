import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/userApi";
import "./auth.css";

export default function Register(){

 const navigate = useNavigate();

 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");
 const [role,setRole] = useState("");

 const [error,setError] = useState("");
 const [loading,setLoading] = useState(false);


 const handleSubmit = async (e) => {

  e.preventDefault();

  setError("");

  if(!name || !email || !password || !role){

   setError("All fields required");
   return;

  }

  try{

   setLoading(true);

   await registerUser({

    name,
    email,
    password,
    role

   });

   alert("Registration successful");

   navigate("/login");

  }

  catch{

   setError("Registration failed");

  }

  finally{

   setLoading(false);

  }

 };


 return(

 <div className="auth-container">


 {/* LEFT PANEL ORANGE */}

 <div className="auth-left register-left">

  <h1>❤️ HopeDrop</h1>

  <h2>Join HopeDrop</h2>

  <p>
   Create account and help communities
  </p>

 </div>



 {/* RIGHT PANEL */}

 <div className="auth-right">

 <button
  className="back-home"
  onClick={()=>navigate("/")}
 >
  ← Back to Home
 </button>


  <h2>Create account</h2>


  <p>

   Already have account?

   <Link to="/login">
    Sign in
   </Link>

  </p>


  <form onSubmit={handleSubmit}>


   <label>Name</label>

   <input
    placeholder="Enter name"
    value={name}
    onChange={(e)=>setName(e.target.value)}
   />


   <label>Email</label>

   <input
    type="email"
    placeholder="Enter email"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
   />


   <label>Password</label>

   <input
    type="password"
    placeholder="Enter password"
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
   />


   <label>Role</label>

   <select
    value={role}
    onChange={(e)=>setRole(e.target.value)}
   >

    <option value="">
     Select role
    </option>

    {/* only public roles */}

    <option value="DONOR">
     Donor
    </option>

    <option value="RECIPIENT">
     Recipient
    </option>

   </select>


   {error && (
    <p className="error">
     {error}
    </p>
   )}


   <button className="primary-btn">

    {loading
     ? "Creating..."
     : "Create Account"}

   </button>


  </form>

 </div>

 </div>

 );

}