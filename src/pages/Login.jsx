import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/authApi";
import "./auth.css";

export default function Login(){

 const navigate = useNavigate();

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");
 const [error,setError] = useState("");
 const [loading,setLoading] = useState(false);


 const handleSubmit = async (e) => {

  e.preventDefault();

  setError("");

  if(!email || !password){

   setError("Enter email and password");
   return;

  }

  try{

   setLoading(true);

   const res = await loginUser({

    email,
    password

   });

   const user = res.data;


   /* convert role to uppercase */

   const role =
   user.role?.toUpperCase();


   /* store login */
   localStorage.setItem(
    "token",
    res.data.token
    );

   localStorage.setItem(
    "user",
    JSON.stringify(user)
   );

   localStorage.setItem(
    "role",
    role
   );

   localStorage.setItem(
    "loggedIn",
    "true"
   );


   /* redirect */

   switch(role){

    case "ADMIN":
     navigate("/admin");
     break;

    case "DONOR":
     navigate("/donor");
     break;

    case "RECIPIENT":
     navigate("/recipient");
     break;

    case "LOGISTICS":
     navigate("/logistics");
     break;

    default:
     navigate("/");

   }

  }

  catch{

   setError("Invalid email or password");

  }

  finally{

   setLoading(false);

  }

 };


 return(

 <div className="auth-container">

 {/* LEFT */}

 <div className="auth-left">

  <h1>❤️ HopeDrop</h1>

  <h2>Welcome back</h2>

  <p>
   Sign in to continue
  </p>

 </div>



 {/* RIGHT */}

 <div className="auth-right">

 <button
  className="back-home"
  onClick={()=>navigate("/")}
 >
  ← Back to Home
 </button>


  <h2>Sign in</h2>

  <p>

   Don't have account?

   <Link to="/register">
    Create one
   </Link>

  </p>


  <form onSubmit={handleSubmit}>

   <label>Email</label>

   <input
    type="email"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
   />


   <label>Password</label>

   <input
    type="password"
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
   />


   {error && (

    <p className="error">

     {error}

    </p>

   )}


   <button className="primary-btn">

    {loading
     ? "Signing in..."
     : "Sign In"}

   </button>

  </form>

 </div>

 </div>

 );

}