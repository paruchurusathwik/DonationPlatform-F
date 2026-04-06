import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
 getDonationsAPI,
 updateDonationStatus
} from "../api/donationApi";

import {
 getRequestsAPI,
 updateRequestStatus
} from "../api/requestApi";

import "../styles/role-dashboard.css";

export default function Logistics() {

 const navigate = useNavigate();

 const [activeTab,setActiveTab]=useState("overview");

 const [donations,setDonations]=useState([]);

 const [requests,setRequests]=useState([]);




 /* LOAD DATA FROM BACKEND */

 useEffect(()=>{

  loadDonations();

  loadRequests();

 },[]);



 const loadDonations=async()=>{

  const res=await getDonationsAPI();

  setDonations(res.data);

 };


 const loadRequests=async()=>{

  const res=await getRequestsAPI();

  setRequests(res.data);

 };



 /* DELIVERY FLOW (same UI behavior) */

 const shipDonation=async(id)=>{

  await updateDonationStatus(
   id,
   "In Transit"
  );

  loadDonations();

 };


 const deliverDonation=async(id)=>{

  await updateDonationStatus(
   id,
   "Delivered"
  );

  loadDonations();

 };



 /* FULFILLMENT */

 const fulfillRequest=async(id)=>{

  await updateRequestStatus(
   id,
   "Fulfilled"
  );

  loadRequests();

 };



 /* STATS (unchanged logic) */

 const stats=useMemo(()=>{

  return{

   incoming:

    donations.filter(d=>

     d.status==="Approved"||

     d.status==="In Transit"

    ).length,


   inTransit:

    donations.filter(d=>

     d.status==="In Transit"

    ).length,


   delivered:

    donations.filter(d=>

     d.status==="Delivered"

    ).length,


   rate:

    donations.length

     ? Math.round(

        (

         donations.filter(d=>

          d.status==="Delivered"

         ).length

         /

         donations.length

        )*100

       )

     :0

  };

 },[donations]);



 /* SAME UI FILTERS */

 const activeShipments=

  donations.filter(d=>

   d.status==="Approved"||

   d.status==="In Transit"

  );



 const incomingRows=

  donations.filter(d=>

   d.status==="Approved"||

   d.status==="In Transit"

  );



 const fulfillmentRows=

  requests.filter(r=>

   r.status==="Approved"

  );



 /* STATIC ROUTES (unchanged) */

 const routes=[

  {

   name:"North District Route",

   info:"Estimated delivery: 2026-02-25",

   assigned:"1 donation(s) assigned",

   status:"Delivered"

  },

  {

   name:"East Community Route",

   info:"Estimated delivery: 2026-03-20",

   assigned:"1 donation(s) assigned",

   status:"In Transit"

  }

 ];



 /* UI EXACT SAME */

 return(

<div className="role-page logisticsflow-layout">

<aside className="logistics-sidebar">

<div>

<div className="brand-wrap">

<div className="brand-icon">▣</div>

<div>

<div className="brand-name">

DonateFlow

</div>

<div className="brand-subtitle">

Management Platform

</div>

</div>

</div>



<div className="sidebar-portal logistics-portal">

Logistics Portal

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
activeTab==="incoming"?"active":""
}`}
onClick={()=>setActiveTab("incoming")}
>

Incoming

</button>



<button
className={`sidebar-link ${
activeTab==="routes"?"active":""
}`}
onClick={()=>setActiveTab("routes")}
>

Routes

</button>



<button
className={`sidebar-link ${
activeTab==="fulfillment"?"active":""
}`}
onClick={()=>setActiveTab("fulfillment")}
>

Fulfillment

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



<div className="logistics-main">

<header className="topbar">

<div className="topbar-title">

<span className="topbar-icon orange">

▣

</span>



<span>

Logistics Dashboard

</span>

</div>

</header>



<main className="page-content">

<section className="page-heading">

<h1>

Logistics Dashboard

</h1>



<p>

Manage deliveries, routes, and fulfillment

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
activeTab==="incoming"?"active":""
}`}
onClick={()=>setActiveTab("incoming")}
>

Incoming

</button>



<button
className={`tab-btn ${
activeTab==="routes"?"active":""
}`}
onClick={()=>setActiveTab("routes")}
>

Routes

</button>



<button
className={`tab-btn ${
activeTab==="fulfillment"?"active":""
}`}
onClick={()=>setActiveTab("fulfillment")}
>

Fulfillment

</button>

</div>



{/* OVERVIEW */}

{activeTab==="overview" && (

<>

<section className="stats-grid-4">

<div className="stat-card modern">

<div>

<div className="stat-label">

Incoming Donations

</div>

<div className="stat-value">

{stats.incoming}

</div>

</div>

<div className="stat-icon box">

▣

</div>

</div>



<div className="stat-card modern">

<div>

<div className="stat-label">

In Transit

</div>

<div className="stat-value">

{stats.inTransit}

</div>

</div>

<div className="stat-icon truck">

🚚

</div>

</div>



<div className="stat-card modern">

<div>

<div className="stat-label">

Delivered

</div>

<div className="stat-value">

{stats.delivered}

</div>

</div>

<div className="stat-icon green">

✓

</div>

</div>



<div className="stat-card modern">

<div>

<div className="stat-label">

Delivery Rate

</div>

<div className="stat-value">

{stats.rate}%

</div>

</div>

<div className="stat-icon bluecard">

▤

</div>

</div>

</section>



<section className="overview-grid">

<div className="panel-card large">

<h2>

Active Shipments

</h2>



{activeShipments.map(d=>(

<div
key={d.id}
className="shipment-item"
>

<div>

<div className="shipment-title">

{d.title}

</div>



<div className="shipment-subtitle">

{d.qty}

</div>

</div>



{d.status==="Approved" && (

<button
className="action-btn"
onClick={()=>shipDonation(d.id)}
>

🚚 Ship

</button>

)}



{d.status==="In Transit" && (

<button
className="action-btn success-btn"
onClick={()=>deliverDonation(d.id)}
>

✅ Deliver

</button>

)}

</div>

))}

</div>



<div className="panel-card side">

<h2>

Routes

</h2>



{routes.map((r,i)=>(

<div
key={i}
className="route-item"
>

<div>

<div className="route-title">

{r.name}

</div>



<div className="route-subtitle">

{r.info}

</div>

</div>



<span className="pill status info">

{r.status}

</span>

</div>

))}

</div>

</section>

</>

)}



{/* INCOMING */}

{activeTab==="incoming" && (

<section className="panel-card large">

<h2>

Incoming Donations

</h2>



<table className="donation-table">

<thead>

<tr>

<th>Title</th>
<th>Donor</th>
<th>Category</th>
<th>Qty</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>



<tbody>

{incomingRows.map(d=>(

<tr key={d.id}>

<td>{d.title}</td>

<td>{d.donor}</td>



<td>

<span className="pill category">

{d.category}

</span>

</td>



<td>{d.qty}</td>



<td>

<span className={`pill status ${
d.status==="In Transit"?"info":"warning"
}`}>

{d.status}

</span>

</td>



<td>

{d.status==="Approved" && (

<button
className="action-btn"
onClick={()=>shipDonation(d.id)}
>

🚚 Ship

</button>

)}



{d.status==="In Transit" && (

<button
className="action-btn success-btn"
onClick={()=>deliverDonation(d.id)}
>

✅ Deliver

</button>

)}

</td>

</tr>

))}

</tbody>

</table>

</section>

)}



{/* FULFILLMENT */}

{activeTab==="fulfillment" && (

<section className="panel-card large">

<h2>

Request Fulfillment

</h2>



<table className="donation-table">

<thead>

<tr>

<th>Request</th>
<th>Recipient</th>
<th>Category</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>



<tbody>

{fulfillmentRows.map(r=>(

<tr key={r.id}>

<td>{r.title}</td>

<td>{r.recipientName}</td>



<td>

<span className="pill category">

{r.category}

</span>

</td>



<td>

<span className="pill status info">

Approved

</span>

</td>



<td>

<button
className="action-btn success-btn"
onClick={()=>fulfillRequest(r.id)}
>

📦 Fulfill

</button>

</td>

</tr>

))}

</tbody>

</table>

</section>

)}

</main>

</div>

</div>

);

}