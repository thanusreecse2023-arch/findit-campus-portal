import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { API_ROOT } from "../config/api";
const API_URL = `${API_ROOT}/reports/public`;

export default function LostItems() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReports() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load lost items.");
        }

        setReports(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, []);

  const categories = [
    "All",
    "Electronics",
    "Accessories",
    "Documents",
    "Bags",
    "Clothing",
    "Others",
  ];

  const filteredReports = reports.filter((report) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (report.itemName || "").toLowerCase().includes(searchText) ||
      (report.location || "").toLowerCase().includes(searchText) ||
      (report.description || "").toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" || report.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="lost-items-page container">
      <section className="lost-items-hero">
        <p className="eyebrow">FINDIT CAMPUS</p>
        <h1>Lost Items</h1>
        <p>
          Browse approved lost-item reports.
          If you recognize an item or have found it,
          please contact the FindIt administrator.
        </p>

        <Link to="/report-lost" className="btn btn-primary">
          Report a Lost Item
        </Link>
      </section>

      <section className="lost-items-content">
        <div className="lost-items-toolbar">
          <input
            type="search"
            placeholder="Search item or location..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>

        {loading && <p>Loading lost items...</p>}

        {error && <p className="form-message">{error}</p>}

        {!loading && !error && filteredReports.length === 0 && (
          <div className="empty-panel">
            <h2>No approved lost reports yet</h2>
            <p>Approved reports will appear here.</p>
          </div>
        )}

        {!loading && !error && filteredReports.length > 0 && (
          <div className="lost-items-grid">
            {filteredReports.map((report) => (
              <article className="lost-item-card" key={report._id}>
                <div className="lost-item-card-top">
                  <span className="lost-item-category">
                    {report.category || "Others"}
                  </span>

                  <span className="lost-item-status">
                    In Progress
                  </span>
                </div>

                <h2>{report.itemName}</h2>

                <p>
                  <strong>Last seen:</strong>{" "}
                  {report.location || "Not provided"}
                </p>

                {report.date && (
                  <p>
                    <strong>Date lost:</strong> {report.date}
                  </p>
                )}

                <p className="lost-item-description">
                  {report.description || "No description provided."}
                </p>

                <Link
                  to="/report-lost"
                  className="btn btn-outline"
                >
                  Contact Admin
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
