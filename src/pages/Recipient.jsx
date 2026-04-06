import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
 getDonationsAPI
} from "../api/donationApi";

import {
 getRequestsAPI,
 addRequestAPI
} from "../api/requestApi";

import "../styles/role-dashboard.css";


export default function Recipient() {

 const navigate = useNavigate();

 const [activeTab,setActiveTab] =
  useState("overview");

 const [donations,setDonations] =
  useState([]);

 const [requests,setRequests] =
  useState([]);

 const [search,setSearch] =
  useState("");

 const [showModal,setShowModal] =
  useState(false);


 const [title,setTitle] =
  useState("");

 const [description,setDescription] =
  useState("");

 const [category,setCategory] =
  useState("");

 const [urgency,setUrgency] =
  useState("");



 /* LOAD DATA FROM DATABASE */

 useEffect(()=>{

  loadDonations();

  loadRequests();

 },[]);



 const loadDonations =
  async()=>{

   const res =
    await getDonationsAPI();


   setDonations(

    res.data.filter(

     d=>d.status==="Approved"

    )

   );

 };


 const loadRequests =
  async()=>{

   const res =
    await getRequestsAPI();

   setRequests(res.data);

 };



 /* SUBMIT REQUEST */

 const submitRequest =
  async()=>{

   if(!title.trim()){

    alert("Please enter a request title");

    return;

   }


   await addRequestAPI({

    title:title.trim(),

    description:description.trim(),

    category:category.trim(),

    urgency:urgency.trim(),

    status:"Pending",

    date:new Date()
     .toLocaleDateString()

   });


   loadRequests();


   setTitle("");

   setDescription("");

   setCategory("");

   setUrgency("");

   setShowModal(false);

   setActiveTab("overview");


   alert("Request submitted successfully");

 };



 /* SEARCH FILTER */

 const filteredDonations =
  donations.filter(d=>{

   const text =
    `${d.title||d.item||""}
     ${d.category||""}
     ${d.description||""}`;


   return text
    .toLowerCase()
    .includes(

     search.toLowerCase()

    );

 });



 /* STATS */

 const stats =
  useMemo(()=>{

   return{

    available:
     donations.length,

    myRequests:
     requests.length,

    fulfilled:
     requests.filter(
      r=>r.status==="Fulfilled"
     ).length,

    pending:
     requests.filter(
      r=>r.status==="Pending"
     ).length

   };

  },[donations,requests]);



 const recentRequests =
  [...requests]
  .slice(-2)
  .reverse();



 return(

<div className="role-page recipientflow-layout">


{/* SIDEBAR */}

<aside className="recipient-sidebar">

<div>

<div className="brand-wrap">

<div className="brand-icon">
▣
</div>

<div>

<div className="brand-name">
DonateFlow
</div>

<div className="brand-subtitle">
Management Platform
</div>

</div>

</div>



<div className="sidebar-portal recipient-portal">
Recipient Portal
</div>



<div className="sidebar-label">
NAVIGATION
</div>



<button
className={`sidebar-link ${
activeTab==="overview"?"active":""
}`}
onClick={()=>setActiveTab("overview")}
>
Dashboard
</button>



<button
className={`sidebar-link ${
activeTab==="browse"?"active":""
}`}
onClick={()=>setActiveTab("browse")}
>
Browse Donations
</button>



<button
className={`sidebar-link ${
activeTab==="requests"?"active":""
}`}
onClick={()=>setActiveTab("requests")}
>
My Requests
</button>



<button
className={`sidebar-link ${
activeTab==="notifications"?"active":""
}`}
onClick={()=>setActiveTab("notifications")}
>
Notifications
</button>


</div>



<div className="sidebar-bottom">

<button
className="sidebar-footer-link"
onClick={()=>navigate("/")}
>
Home
</button>


<button
className="sidebar-footer-link"
onClick={()=>navigate("/")}
>
Switch Role
</button>

</div>

</aside>



{/* MAIN */}

<div className="recipient-main">


<header className="topbar">

<div className="topbar-title">

<span className="topbar-icon blue">
▣
</span>

<span>
Recipient Dashboard
</span>

</div>



<button
className="new-request-btn"
onClick={()=>setShowModal(true)}
>

<span className="btn-circle">
↗
</span>

New Request

</button>

</header>



<main className="page-content">


<section className="page-heading">

<h1>
Recipient Dashboard
</h1>

<p>
Browse donations and manage your requests
</p>

</section>



<div className="tabs-row">

<button
className={`tab-btn ${
activeTab==="overview"?"active":""
}`}
onClick={()=>setActiveTab("overview")}
>
Overview
</button>


<button
className={`tab-btn ${
activeTab==="browse"?"active":""
}`}
onClick={()=>setActiveTab("browse")}
>
Browse
</button>


<button
className={`tab-btn ${
activeTab==="requests"?"active":""
}`}
onClick={()=>setActiveTab("requests")}
>
My Requests
</button>


<button
className={`tab-btn ${
activeTab==="notifications"?"active":""
}`}
onClick={()=>setActiveTab("notifications")}
>
Notifications
</button>

</div>



{/* OVERVIEW */}

{activeTab==="overview"&&(

<>

<section className="stats-grid-4">


<div className="stat-card modern">

<div>

<div className="stat-label">
Available Donations
</div>

<div className="stat-value">
{stats.available}
</div>

</div>

<div className="stat-icon box">
▣
</div>

</div>



<div className="stat-card modern">

<div>

<div className="stat-label">
My Requests
</div>

<div className="stat-value">
{stats.myRequests}
</div>

</div>

<div className="stat-icon bluecard">
▤
</div>

</div>



<div className="stat-card modern">

<div>

<div className="stat-label">
Fulfilled
</div>

<div className="stat-value">
{stats.fulfilled}
</div>

</div>

<div className="stat-icon green">
✓
</div>

</div>



<div className="stat-card modern">

<div>

<div className="stat-label">
Pending
</div>

<div className="stat-value">
{stats.pending}
</div>

</div>

<div className="stat-icon warn">
!
</div>

</div>


</section>



<section className="overview-grid">


<div className="panel-card large">

<div className="panel-title-wrap">

<h2>
Available Donations
</h2>

<p>
Recently approved donations
</p>

</div>



{filteredDonations.length===0?

<div className="empty-state">

No approved donations

</div>

:

<div className="donation-list">

{filteredDonations.map(d=>(

<div
className="donation-item"
key={d.id}
>

<div>

<div className="donation-title">

{d.title||d.item}

</div>


<div className="donation-subtitle">

{d.qty||""} items · {d.date}

</div>

</div>


<span className="pill category">

{d.category}

</span>

</div>

))}

</div>

}


</div>



<div className="panel-card side">

<div className="panel-title-wrap">

<h2>
My Recent Requests
</h2>

</div>



{recentRequests.length===0?

<div className="empty-state">

No requests yet

</div>

:

<div className="request-list">

{recentRequests.map(r=>(

<div
className="request-item"
key={r.id}
>

<div>

<div className="request-title">

{r.title}

</div>


<div className="request-subtitle">

{r.date}

</div>

</div>


<span className="pill status">

{r.status}

</span>

</div>

))}

</div>

}

</div>


</section>

</>

)}



{/* REQUEST TABLE */}

{activeTab==="requests"&&(

<section className="panel-card large">

<h2>
My Requests
</h2>



<table className="donation-table">

<thead>

<tr>

<th>Title</th>
<th>Category</th>
<th>Urgency</th>
<th>Status</th>
<th>Date</th>

</tr>

</thead>



<tbody>

{requests.map(r=>(

<tr key={r.id}>

<td>{r.title}</td>

<td>{r.category}</td>

<td>{r.urgency}</td>

<td>{r.status}</td>

<td>{r.date}</td>

</tr>

))}

</tbody>

</table>

</section>

)}



</main>

</div>



{/* MODAL */}

{showModal && (

<div
 className="modal-overlay"
 onClick={()=>setShowModal(false)}
>

<div
 className="request-modal"
 onClick={e=>e.stopPropagation()}
>


{/* HEADER */}

<div className="modal-header">

<h2>

Submit a Request

</h2>


<button
 className="close-btn"
 onClick={()=>setShowModal(false)}
>

×

</button>

</div>



{/* TITLE */}

<div className="form-group">

<label>

Title

</label>


<input
 type="text"
 placeholder="What do you need?"
 value={title}
 onChange={e=>setTitle(e.target.value)}
/>

</div>



{/* DESCRIPTION */}

<div className="form-group">

<label>

Description

</label>


<textarea
 placeholder="Describe your needs..."
 value={description}
 onChange={e=>setDescription(e.target.value)}
/>

</div>



{/* CATEGORY + URGENCY */}

<div className="form-grid">


<div className="form-group">

<label>

Category

</label>


<select
 value={category}
 onChange={e=>setCategory(e.target.value)}
>

<option value="">
Category
</option>


<option value="Food">
Food
</option>


<option value="Shelter">
Shelter
</option>


<option value="Education">
Education
</option>


<option value="Medical">
Medical
</option>


<option value="Clothing">
Clothing
</option>

</select>

</div>



<div className="form-group">

<label>

Urgency

</label>


<select
 value={urgency}
 onChange={e=>setUrgency(e.target.value)}
>

<option value="">
Urgency
</option>


<option value="Low">
Low
</option>


<option value="Medium">
Medium
</option>


<option value="High">
High
</option>


<option value="Critical">
Critical
</option>

</select>

</div>



</div>



{/* SUBMIT BUTTON */}

<button
 className="submit-btn full"
 onClick={submitRequest}
>

Submit Request

</button>



</div>

</div>

)}

</div>

);

}