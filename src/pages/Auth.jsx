import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Auth() {

 const navigate = useNavigate();
 const location = useLocation();

 const redirectTo =
  location.state?.redirectTo || "/";

 const [isRegister,setIsRegister] =
 useState(location.pathname === "/register");

 useEffect(()=>{

  setIsRegister(
   location.pathname === "/register"
  );

 },[location.pathname]);


 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");
 const [role,setRole] = useState("");


 const handleSubmit = () => {

  if(!email || !password ||
   (isRegister && (!name || !role))
  ){

   alert("Please fill all fields");
   return;

  }


  /* DEMO STORAGE */

  localStorage.setItem(
   "loggedIn","true"
  );

  localStorage.setItem(
   "userName",name || "User"
  );

  localStorage.setItem(
   "role",role
  );


  /* ROLE REDIRECT */

  if(role === "donor")
   navigate("/donor");

  else if(role === "recipient")
   navigate("/recipient");

  else if(role === "logistics")
   navigate("/logistics");

  else if(role === "admin")
   navigate("/admin");

  else
   navigate(redirectTo);

 };


 const switchMode = () => {

  navigate(

   isRegister
   ? "/login"
   : "/register",

   {state:{redirectTo}}

  );

 };


 return(

 <div className={`auth-wrapper ${isRegister?"switch":""}`}>

 {/* LEFT PANEL */}

 <div className="auth-panel left">

  <h1>

   {isRegister
    ? "Welcome Back!"
    : "Hello There!"}

  </h1>


  <p>

   {isRegister
    ? "Already have an account?"
    : "New to HopeDrop?"}

  </p>


  <button onClick={switchMode}>

   {isRegister
    ? "Login →"
    : "Register →"}

  </button>

 </div>



 {/* RIGHT PANEL */}

 <div className="auth-panel right">

  <h2>

   {isRegister
    ? "Register"
    : "Login"}

  </h2>


 {/* NAME */}

 {isRegister && (

 <input
  placeholder="Full Name"
  value={name}
  onChange={

   e=>setName(
    e.target.value
   )

  }
 />

 )}


 {/* EMAIL */}

 <input
  placeholder="Email"
  value={email}
  onChange={

   e=>setEmail(
    e.target.value
   )

  }
 />


 {/* PASSWORD */}

 <input
  type="password"
  placeholder="Password"
  value={password}

  onChange={

   e=>setPassword(
    e.target.value
   )

  }

 />


 {/* ROLE DROPDOWN */}

 {isRegister && (

 <select
  value={role}
  onChange={

   e=>setRole(
    e.target.value
   )

  }
 >

 <option value="">
  Select Role
 </option>

 <option value="donor">
  Donor
 </option>

 <option value="recipient">
  Recipient
 </option>

 <option value="logistics">
  Logistics
 </option>

 <option value="admin">
  Admin
 </option>

 </select>

 )}



 <button
  className="primary"
  onClick={handleSubmit}
 >

 {isRegister
  ? "Create Account"
  : "Login"}

 </button>


 </div>

 </div>

 );

}