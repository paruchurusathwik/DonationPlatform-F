import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
 getDonationsAPI,
 addDonationAPI
} from "../api/donationApi";
import "../styles/role-dashboard.css";

export default function Donor() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [donations, setDonations] = useState([]);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");

  useEffect(() => {

 loadDonations();

}, []);


const loadDonations = async () => {

 const res = await getDonationsAPI();

 setDonations(res.data);

};

  const refreshDonations = () => {
    const latest = getDonations();
    setDonations(latest);
    return latest;
  };

  const submitDonation = async () => {

 if (!title.trim()) {
  alert("Enter title");
  return;
 }

 if (!category.trim()) {
  alert("Select category");
  return;
 }

 if (!quantity) {
  alert("Enter quantity");
  return;
 }

 const donationData = {

  title,
  category,
  quantity,
  donorName: "Donor User",
  date: new Date().toLocaleDateString()

 };

 await addDonationAPI(donationData);

 loadDonations();

 setTitle("");
 setCategory("");
 setDescription("");
 setQuantity("");
 setUnit("");

 setActiveTab("overview");

 alert("Donation saved to database");

};

  const stats = useMemo(() => {
    return {
      total: donations.length,
      donated: donations.filter((d) => d.status === "Donated").length,
      inTransit: donations.filter((d) => d.status === "In Transit").length,
      delivered: donations.filter((d) => d.status === "Delivered").length,
    };
  }, [donations]);

  const recentDonations = [...donations].slice(-3).reverse();

  const activityFeed = donations.length
    ? [
        `created donation ${donations[donations.length - 1].title || donations[donations.length - 1].item}`,
      ]
    : ["No activity yet"];

  return (
    <div className="role-page donateflow-layout">
      <aside className="donateflow-sidebar">
        <div>
          <div className="brand-wrap">
            <div className="brand-icon">♡</div>
            <div>
              <div className="brand-name">DonateFlow</div>
              <div className="brand-subtitle">Management Platform</div>
            </div>
          </div>

          <div className="sidebar-portal">Donor Portal</div>

          <div className="sidebar-label">NAVIGATION</div>

          <button
            className={`sidebar-link ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
            type="button"
          >
            Dashboard
          </button>

          <button
            className={`sidebar-link ${activeTab === "create" ? "active" : ""}`}
            onClick={() => setActiveTab("create")}
            type="button"
          >
            New Donation
          </button>

          <button
            className={`sidebar-link ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
            type="button"
          >
            My Donations
          </button>
        </div>

        <div className="sidebar-bottom">
          <button className="sidebar-footer-link" onClick={() => navigate("/")} type="button">
            Home
          </button>
          <button className="sidebar-footer-link" onClick={() => navigate("/")} type="button">
            Switch Role
          </button>
        </div>
      </aside>

      <div className="donateflow-main">
        <header className="topbar">
          <div className="topbar-title">
            <span className="topbar-icon">♡</span>
            <span>Donor Dashboard</span>
          </div>

          <button className="new-donation-btn" onClick={() => setActiveTab("create")} type="button">
            <span className="btn-circle">+</span>
            New Donation
          </button>
        </header>

        <main className="page-content">
          <section className="page-heading">
            <h1>Donor Dashboard</h1>
            <p>Track your donations and their impact</p>
          </section>

          <div className="tabs-row">
            <button
              className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
              onClick={() => setActiveTab("overview")}
              type="button"
            >
              Overview
            </button>
            <button
              className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
              onClick={() => setActiveTab("history")}
              type="button"
            >
              History
            </button>
            <button
              className={`tab-btn ${activeTab === "create" ? "active" : ""}`}
              onClick={() => setActiveTab("create")}
              type="button"
            >
              Create
            </button>
          </div>

          {activeTab === "overview" && (
            <>
              <section className="stats-grid-4">
                <div className="stat-card modern">
                  <div>
                    <div className="stat-label">Total Donations</div>
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-note">↑ 12% from last month</div>
                  </div>
                  <div className="stat-icon heart">♡</div>
                </div>

                <div className="stat-card modern">
                  <div>
                    <div className="stat-label">Items Donated</div>
                    <div className="stat-value">
                      {donations.reduce((sum, d) => sum + (Number(d.qty) || 0), 0)}
                    </div>
                    <div className="stat-note">Across all categories</div>
                  </div>
                  <div className="stat-icon box">⬦</div>
                </div>

                <div className="stat-card modern">
                  <div>
                    <div className="stat-label">In Transit</div>
                    <div className="stat-value">{stats.inTransit}</div>
                    <div className="stat-note">&nbsp;</div>
                  </div>
                  <div className="stat-icon truck">🚚</div>
                </div>

                <div className="stat-card modern">
                  <div>
                    <div className="stat-label">Delivered</div>
                    <div className="stat-value">{stats.delivered}</div>
                    <div className="stat-note">↑ 25% from last month</div>
                  </div>
                  <div className="stat-icon check">✓</div>
                </div>
              </section>

              <section className="overview-grid">
                <div className="panel-card large">
                  <div className="panel-title-wrap">
                    <h2>Recent Donations</h2>
                    <p>Your latest donation activity</p>
                  </div>

                  {recentDonations.length === 0 ? (
                    <div className="empty-state">No donations yet</div>
                  ) : (
                    <table className="donation-table">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Category</th>
                          <th>Qty</th>
                          <th>Status</th>
                          <th>Progress</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentDonations.map((d, index) => (
                          <tr key={d.id || index}>
                            <td>{d.title || d.item}</td>
                            <td>
                              <span className="pill category">
                                {d.category || "General"}
                              </span>
                            </td>
                            <td>{d.qty} {d.unit || "items"}</td>
                            <td>
                              <span className={`pill status ${d.status === "Delivered" ? "success" : d.status === "In Transit" ? "warning" : "info"}`}>
                                {d.status || "Pending"}
                              </span>
                            </td>
                            <td>
                              <div className="progress-dots">
                                <span className="dot done" />
                                <span className={d.progress >= 25 ? "dot done" : "dot"} />
                                <span className={d.progress >= 50 ? "dot done" : "dot"} />
                                <span className={d.progress >= 75 ? "dot done" : "dot"} />
                                <span className={d.progress >= 100 ? "dot done" : "dot"} />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                <div className="panel-card side">
                  <div className="panel-title-wrap">
                    <h2>Activity Feed</h2>
                  </div>

                  <ul className="activity-list">
                    {activityFeed.map((text, idx) => (
                      <li key={idx}>
                        <span className="activity-dot" />
                        <div>
                          <div className="activity-text">{text}</div>
                          <div className="activity-date">{new Date().toLocaleDateString()}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </>
          )}

          {activeTab === "create" && (
            <section className="form-card">
              <h2>Create New Donation</h2>
              <p>Fill in the details to submit a donation for review</p>

              <div className="form-grid">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Winter Clothing"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Select category</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Education">Education</option>
                    <option value="Shelter">Shelter</option>
                    <option value="Food">Food</option>
                    <option value="Medical">Medical</option>
                  </select>
                </div>

                <div className="form-group full">
                  <label>Description</label>
                  <textarea
                    placeholder="Describe your donation..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Quantity</label>
                  <input
                    type="number"
                    placeholder="50"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Unit</label>
                  <input
                    type="text"
                    placeholder="e.g. items, kits, boxes"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                  />
                </div>
              </div>

              <button className="submit-btn" onClick={submitDonation} type="button">
                <span className="btn-circle">+</span>
                Submit Donation
              </button>
            </section>
          )}

          {activeTab === "history" && (
            <section className="panel-card large">
              <div className="panel-title-wrap">
                <h2>My Donations</h2>
                <p>Your complete donation record</p>
              </div>

              {donations.length === 0 ? (
                <div className="empty-state">No donation history yet</div>
              ) : (
                <table className="donation-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Qty</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((d) => (
                      <tr key={d.id}>
                        <td>{d.title || d.item}</td>
                        <td>
                          <span className="pill category">{d.category || "General"}</span>
                        </td>
                        <td>{d.qty} {d.unit || "items"}</td>
                        <td>
                          <span className={`pill status ${d.status === "Delivered" ? "success" : d.status === "In Transit" ? "warning" : "info"}`}>
                            {d.status || "Pending"}
                          </span>
                        </td>
                        <td>{d.date || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}