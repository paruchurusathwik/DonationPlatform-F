import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsersAPI } from "../api/adminApi";
import {
 getDonationsAPI,
 updateDonationStatus
} from "../api/donationApi";

import {
 getRequestsAPI,
 updateRequestStatus
} from "../api/requestApi";
import "../styles/role-dashboard.css";

export default function Admin() {

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [users,setUsers] = useState([]);
  const loadUsers = async () => {

 try{

  const res =
  await getUsersAPI();

  setUsers(res.data);

 }

 catch(error){

  console.log(
   "Users fetch error",
   error
  );

 }

};

  useEffect(()=>{

 loadDonations();
 loadRequests();
 loadUsers();

},[]);


const loadDonations = async () => {

 const res =
  await getDonationsAPI();

 setDonations(res.data);

};


const loadRequests = async () => {

 const res =
  await getRequestsAPI();

 setRequests(res.data);

};


  /* ================= HELPER ================= */

  const getDateTime = () => {

    const now = new Date();

    return now.toLocaleString("en-IN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });

  };


  const refreshDonations = () => {

    const data = getDonations();
    setDonations(data);
    return data;

  };


  const refreshRequests = () => {

    const data = getRequests();
    setRequests(data);
    return data;

  };

  


  /* ================= APPROVAL FUNCTIONS ================= */

  /* ================= APPROVAL FUNCTIONS ================= */

const approveDonation = async (id) => {

 await updateDonationStatus(
  id,
  "Approved"
 );

 loadDonations();

};


const rejectDonation = async (id) => {

 await updateDonationStatus(
  id,
  "Rejected"
 );

 loadDonations();

};


const approveRequest = async (id) => {

 await updateRequestStatus(
  id,
  "Approved"
 );

 loadRequests();

};


const rejectRequest = async (id) => {

 await updateRequestStatus(
  id,
  "Rejected"
 );

 loadRequests();

};


  /* ================= STATS ================= */

  const stats = useMemo(() => {

    const delivered =
      donations.filter(d =>
        d.status === "Delivered"
      ).length;

    const pending =
      donations.filter(d =>
        d.status === "Pending"
      ).length +

      requests.filter(r =>
        r.status === "Pending"
      ).length;

    return {

      totalDonations: donations.length,
      totalRequests: requests.length,
      activeUsers: 6,
      delivered,
      pending

    };

  }, [donations, requests]);


  /* ================= FILTER ================= */

  const pendingDonations =
    donations.filter(d =>
      d.status === "Pending"
    );

  const pendingRequests =
    requests.filter(r =>
      r.status === "Pending"
    );


  /* ================= ACTIVITY ================= */

  const activity = [

    ...donations.map(d => ({

      user: d.donor || "Donor",

      action:
        `updated status to ${d.status}`,

      target:
        d.title || d.item,

      type: "Donation",

      time:
        d.datetime ||
        d.date ||
        getDateTime()

    })),



    ...requests.map(r => ({

      user:
        r.recipient || "Recipient",

      action:

        r.status === "Approved"
          ? "approved request"
          : "created request",

      target:
        r.title,

      type: "Request",

      time:
        r.datetime ||
        r.date ||
        getDateTime()

    }))

  ].reverse();



  /* ================= REPORT DATA ================= */

  const categoryCount = {};

  donations.forEach(d => {

    const cat =
      d.category || "Other";

    categoryCount[cat] =
      (categoryCount[cat] || 0) + 1;

  });



  /* ================= UI ================= */

  return (

    <div className="role-page logisticsflow-layout">

      {/* SIDEBAR */}

      <aside className="logistics-sidebar">

        <div>

          <div className="brand-wrap">

            <div className="brand-icon">
              ❤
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


          <div className="sidebar-portal">
            Admin Portal
          </div>


          <div className="sidebar-label">
            NAVIGATION
          </div>


          <button
            className={`sidebar-link ${activeTab==="overview"?"active":""}`}
            onClick={()=>setActiveTab("overview")}
          >
            Dashboard
          </button>


          <button
            className={`sidebar-link ${activeTab==="users"?"active":""}`}
            onClick={()=>setActiveTab("users")}
          >
            Users
          </button>


          <button
            className={`sidebar-link ${activeTab==="approvals"?"active":""}`}
            onClick={()=>setActiveTab("approvals")}
          >
            Approvals
          </button>


          <button
            className={`sidebar-link ${activeTab==="activity"?"active":""}`}
            onClick={()=>setActiveTab("activity")}
          >
            Activity Log
          </button>


          <button
            className={`sidebar-link ${activeTab==="reports"?"active":""}`}
            onClick={()=>setActiveTab("reports")}
          >
            Reports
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

      <div className="logistics-main">


        <header className="topbar">

          <div className="topbar-title">

            <span>🛡</span>

            <span>
              Admin Dashboard
            </span>

          </div>

        </header>



        <main className="page-content">


          <section className="page-heading">

            <h1>
              Admin Dashboard
            </h1>

            <p>
              Platform oversight and management
            </p>

          </section>



          {/* TAB MENU */}

          <div className="tabs-row">


            <button
              className={`tab-btn ${activeTab==="overview"?"active":""}`}
              onClick={()=>setActiveTab("overview")}
            >
              Overview
            </button>



            <button
              className={`tab-btn ${activeTab==="approvals"?"active":""}`}
              onClick={()=>setActiveTab("approvals")}
            >

              Approvals

              <span className="badge">
                {stats.pending}
              </span>

            </button>



            <button
              className={`tab-btn ${activeTab==="users"?"active":""}`}
              onClick={()=>setActiveTab("users")}
            >
              Users
            </button>



            <button
              className={`tab-btn ${activeTab==="activity"?"active":""}`}
              onClick={()=>setActiveTab("activity")}
            >
              Activity
            </button>



            <button
              className={`tab-btn ${activeTab==="reports"?"active":""}`}
              onClick={()=>setActiveTab("reports")}
            >
              Reports
            </button>


          </div>



          {/* ================= OVERVIEW ================= */}

          {activeTab==="overview" && (

            <>

              <section className="stats-grid-4">


                <div className="stat-card modern">

                  <div>

                    <div className="stat-label">
                      Total Donations
                    </div>

                    <div className="stat-value">
                      {stats.totalDonations}
                    </div>

                  </div>

                </div>



                <div className="stat-card modern">

                  <div>

                    <div className="stat-label">
                      Total Requests
                    </div>

                    <div className="stat-value">
                      {stats.totalRequests}
                    </div>

                  </div>

                </div>



                <div className="stat-card modern">

                  <div>

                    <div className="stat-label">
                      Active Users
                    </div>

                    <div className="stat-value">
                      {stats.activeUsers}
                    </div>

                  </div>

                </div>



                <div className="stat-card modern">

                  <div>

                    <div className="stat-label">
                      Pending Approvals
                    </div>

                    <div className="stat-value">
                      {stats.pending}
                    </div>

                  </div>

                </div>


              </section>



              <section className="overview-grid">


                {/* RECENT ACTIVITY */}

                <div className="panel-card large">

                  <h2>
                    Recent Activity
                  </h2>


                  {activity.slice(0,6).map((a,i)=>(

                    <div
                      key={i}
                      className="activity-item"
                    >

                      <div className="dot"></div>


                      <div>

                        <b>
                          {a.user}
                        </b>

                        {" "}
                        {a.action}

                        " {a.target} "


                        <div className="activity-time">
                          {a.time}
                        </div>

                      </div>

                    </div>

                  ))}

                </div>



                {/* ALERTS */}

                <div className="panel-card side">

                  <h2>
                    Alerts
                  </h2>


                  {stats.pending>0 && (

                    <div className="alert warn">

                      {stats.pending}
                      {" "}
                      items pending approval

                    </div>

                  )}



                  {requests.filter(
                    r => r.urgency==="High"
                  ).length>0 && (

                    <div className="alert danger">

                      urgent requests waiting

                    </div>

                  )}


                </div>


              </section>

            </>

          )}



          {/* ================= APPROVALS ================= */}

          {activeTab==="approvals" && (

            <>

              <section className="panel-card large">

                <h2>
                  Pending Donations
                </h2>


                <table className="donation-table">


                  <thead>

                    <tr>

                      <th>Title</th>
                      <th>Donor</th>
                      <th>Category</th>
                      <th>Qty</th>
                      <th>Date</th>
                      <th>Actions</th>

                    </tr>

                  </thead>



                  <tbody>

                    {pendingDonations.map(d=>(

                      <tr key={d.id}>

                        <td>
                          {d.title||d.item}
                        </td>

                        <td>
                          {d.donor||"Donor"}
                        </td>

                        <td>
                          {d.category}
                        </td>

                        <td>
                          {d.qty}
                        </td>

                        <td>
                          {d.date}
                        </td>


                        <td>

                          <button
                            className="action-btn success-btn"
                            onClick={()=>approveDonation(d.id)}
                          >
                            Approve
                          </button>


                          <button
                            className="action-btn"
                            onClick={()=>rejectDonation(d.id)}
                          >
                            Reject
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>


                </table>

              </section>



              <section className="panel-card large">

                <h2>
                  Pending Requests
                </h2>


                <table className="donation-table">

                  <thead>

                    <tr>

                      <th>Title</th>
                      <th>Recipient</th>
                      <th>Category</th>
                      <th>Urgency</th>
                      <th>Date</th>
                      <th>Actions</th>

                    </tr>

                  </thead>



                  <tbody>

                    {pendingRequests.map(r=>(

                      <tr key={r.id}>

                        <td>
                          {r.title}
                        </td>

                        <td>
                          {r.recipient||"Recipient"}
                        </td>

                        <td>
                          {r.category}
                        </td>

                        <td>
                          {r.urgency}
                        </td>

                        <td>
                          {r.date}
                        </td>


                        <td>

                          <button
                            className="action-btn success-btn"
                            onClick={()=>approveRequest(r.id)}
                          >
                            Approve
                          </button>


                          <button
                            className="action-btn"
                            onClick={()=>rejectRequest(r.id)}
                          >
                            Reject
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </section>

            </>

          )}



          {/* ================= USERS ================= */}

          {activeTab==="users" && (

          <section className="panel-card large">

          <h2>User Management</h2>

          <table className="donation-table">

          <thead>

          <tr>

          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Joined</th>

          </tr>

          </thead>

          <tbody>

          {users.map(user=>(

          <tr key={user.id}>

          <td>{user.name}</td>

          <td>{user.email}</td>

          <td>{user.role}</td>

          <td>{new Date().getFullYear()}</td>

          </tr>

          ))}

          </tbody>

          </table>

          </section>

          )}



          {/* ================= ACTIVITY ================= */}

          {activeTab==="activity" && (

            <section className="panel-card large">

              <h2>
                Audit Log
              </h2>


              <table className="donation-table">

                <thead>

                  <tr>

                    <th>User</th>
                    <th>Action</th>
                    <th>Target</th>
                    <th>Type</th>
                    <th>Time</th>

                  </tr>

                </thead>



                <tbody>

                  {activity.map((a,i)=>(

                    <tr key={i}>

                      <td>
                        {a.user}
                      </td>


                      <td>
                        {a.action}
                      </td>


                      <td>
                        {a.target}
                      </td>


                      <td>

                        <span
                          className={`pill type ${
                            a.type==="Donation"
                              ? "donation"
                              : "request"
                          }`}
                        >
                          {a.type}
                        </span>

                      </td>


                      <td>
                        {a.time}
                      </td>


                    </tr>

                  ))}

                </tbody>

              </table>

            </section>

          )}



          {/* ================= REPORTS ================= */}

          {activeTab==="reports" && (

            <section className="panel-card large">

              <h2>
                Donation Distribution by Category
              </h2>


              {Object.keys(categoryCount).map(cat=>(

                <div
                  key={cat}
                  className="report-bar"
                >

                  <div>
                    {cat}
                  </div>


                  <div className="bar">

                    <span
                      style={{
                        width:
                          (categoryCount[cat]/
                          donations.length)*100+"%"
                      }}
                    ></span>

                  </div>

                </div>

              ))}

            </section>

          )}


        </main>

      </div>

    </div>

  );

}