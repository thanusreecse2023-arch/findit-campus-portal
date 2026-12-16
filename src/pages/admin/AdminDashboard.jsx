
import React, { useEffect, useState } from "react";
import { API_ROOT } from "../../config/api";

const ITEMS_API = `${API_ROOT}/items`;
const REPORTS_API = `${API_ROOT}/reports`;

const emptyForm = {
  name: "",
  category: "Electronics",
  location: "",
  date: "",
  description: "",
  image: "",
};

export default function AdminDashboard() {
  const [items, setItems] = useState([]);
  const [reports, setReports] = useState([]);
  const [activeTab, setActiveTab] = useState("items");
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [updatingReport, setUpdatingReport] = useState("");
  const [deletingReport, setDeletingReport] = useState("");

  function getToken() {
    return localStorage.getItem("findit_admin_token");
  }

  async function loadDashboard() {
    setLoading(true);

    try {
      const token = getToken();

      const [itemsResponse, reportsResponse] = await Promise.all([
        fetch(ITEMS_API),
        fetch(REPORTS_API, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      const itemsResult = await itemsResponse.json();
      const reportsResult = await reportsResponse.json();

      if (!itemsResponse.ok) {
        throw new Error("Could not load found items.");
      }

      if (!reportsResponse.ok) {
        throw new Error(
          reportsResult.message || "Could not load lost reports."
        );
      }

      setItems(
        Array.isArray(itemsResult)
          ? itemsResult
          : itemsResult.data || []
      );

      setReports(
        Array.isArray(reportsResult)
          ? reportsResult
          : reportsResult.data || []
      );

      setMessage("");
    } catch (error) {
      setMessage(error.message || "Could not connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (localStorage.getItem("findit_admin_logged_in") !== "true") {
      window.location.href = "/admin/login";
      return;
    }

    loadDashboard();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleImageChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Please choose an image smaller than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result,
      }));

      setMessage("");
    };

    reader.onerror = () => {
      setMessage("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
  }

  async function handleAddItem(event) {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const token = getToken();

      const response = await fetch(ITEMS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          status: "Found",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add item.");
      }

      setForm(emptyForm);
      setMessage("Found item added successfully!");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message || "Could not add item.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteItem(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this found item?"
    );

    if (!confirmed) return;

    try {
      const token = getToken();

      const response = await fetch(`${ITEMS_API}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Delete failed.");
      }

      setMessage("Item deleted successfully.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message || "Could not delete item.");
    }
  }

  async function handleApproveReport(reportId) {
    const confirmed = window.confirm(
      "Approve this lost-item report and mark it In Progress?"
    );

    if (!confirmed) return;

    setUpdatingReport(reportId);
    setMessage("");

    try {
      const token = getToken();

      const response = await fetch(`${REPORTS_API}/${reportId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "In Progress",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Could not approve the report."
        );
      }

      setMessage("Report approved! Status is now In Progress.");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message || "Unable to update report status.");
    } finally {
      setUpdatingReport("");
    }
  }

  // NEW FEATURE: DELETE LOST REPORT
  async function handleDeleteReport(reportId) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this lost-item report?"
    );

    if (!confirmed) return;

    setDeletingReport(reportId);
    setMessage("");

    try {
      const token = getToken();

      const response = await fetch(`${REPORTS_API}/${reportId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Could not delete lost report."
        );
      }

      setMessage("Lost-item report deleted successfully!");
      await loadDashboard();
    } catch (error) {
      setMessage(error.message || "Unable to delete lost report.");
    } finally {
      setDeletingReport("");
    }
  }

  function handleLogout() {
    localStorage.removeItem("findit_admin_token");
    localStorage.removeItem("findit_admin_user");
    localStorage.removeItem("findit_admin_logged_in");

    window.location.href = "/admin/login";
  }

  return (
    <main className="admin-page container">
      <div className="admin-header">
        <div>
          <p className="eyebrow">FINDIT CONTROL CENTER</p>
          <h1>Admin Dashboard</h1>
          <p>Manage campus found items and student reports.</p>
        </div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {message && <div className="form-message">{message}</div>}

      <div className="admin-stats">
        <div className="stat-card">
          <span>Total Found Items</span>
          <strong>{items.length}</strong>
        </div>

        <div className="stat-card">
          <span>Lost Reports</span>
          <strong>{reports.length}</strong>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          className={activeTab === "items" ? "active" : ""}
          onClick={() => setActiveTab("items")}
        >
          Found Items
        </button>

        <button
          type="button"
          className={activeTab === "reports" ? "active" : ""}
          onClick={() => setActiveTab("reports")}
        >
          Lost Reports
        </button>
      </div>

      {activeTab === "items" && (
        <div className="admin-layout">
          <section className="admin-content">
            <h2>Add a Found Item</h2>

            <form
              className="form-card admin-form"
              onSubmit={handleAddItem}
            >
              <label>
                Item Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Example: Blue water bottle"
                  required
                />
              </label>

              <label>
                Category
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option>Electronics</option>
                  <option>Accessories</option>
                  <option>Documents</option>
                  <option>Bags</option>
                  <option>Clothing</option>
                  <option>Others</option>
                </select>
              </label>

              <label>
                Found Location *
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Example: Library"
                  required
                />
              </label>

              <label>
                Date Found
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe the item..."
                />
              </label>

              <label>
                Item Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </label>

              {form.image && (
                <div className="image-preview">
                  <img
                    src={form.image}
                    alt="Selected item preview"
                  />

                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() =>
                      setForm((previous) => ({
                        ...previous,
                        image: "",
                      }))
                    }
                  >
                    Remove Photo
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? "Adding..." : "Add Found Item"}
              </button>
            </form>
          </section>

          <section className="admin-content">
            <div className="admin-section-heading">
              <h2>Recently Added Items</h2>

              <button
                type="button"
                className="btn btn-outline"
                onClick={loadDashboard}
              >
                Refresh
              </button>
            </div>

            {loading ? (
              <p>Loading items...</p>
            ) : items.length === 0 ? (
              <div className="empty-panel">
                <h3>No found items yet</h3>
                <p>Add your first item using the form.</p>
              </div>
            ) : (
              <div className="admin-item-list">
                {items.map((item) => (
                  <article
                    className="admin-item-row"
                    key={item._id || item.id}
                  >
                    {item.image || item.imageUrl ? (
                      <img
                        src={item.image || item.imageUrl}
                        alt={item.name || "Found item"}
                      />
                    ) : (
                      <div className="admin-image-placeholder">
                        F
                      </div>
                    )}

                    <div className="admin-item-info">
                      <h3>{item.name || item.title}</h3>
                      <p>{item.category || "Others"}</p>
                      <small>{item.location || "Campus"}</small>
                    </div>

                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() =>
                        handleDeleteItem(item._id || item.id)
                      }
                    >
                      Delete
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {activeTab === "reports" && (
        <section className="admin-content reports-section">
          <div className="admin-section-heading">
            <h2>Student Lost-Item Reports</h2>

            <button
              type="button"
              className="btn btn-outline"
              onClick={loadDashboard}
            >
              Refresh Reports
            </button>
          </div>

          {loading ? (
            <p>Loading reports...</p>
          ) : reports.length === 0 ? (
            <div className="empty-panel">
              <h3>No reports submitted</h3>
              <p>Student reports will appear here.</p>
            </div>
          ) : (
            <div className="reports-list">
              {reports.map((report) => {
                const reportId = report._id || report.id;

                return (
                  <article
                    className="report-card"
                    key={reportId}
                  >
                    <h3>
                      {report.itemName || report.name || "Lost item"}
                    </h3>

                    <p>
                      <strong>Student:</strong>{" "}
                      {report.name || "Not provided"}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {report.email || "Not provided"}
                    </p>

                    <p>
                      <strong>Category:</strong>{" "}
                      {report.category || "Others"}
                    </p>

                    <p>
                      <strong>Last seen:</strong>{" "}
                      {report.location || "Not provided"}
                    </p>

                    <p>
                      <strong>Description:</strong>{" "}
                      {report.description || "No description"}
                    </p>

                    <p>
                      <strong>Report status:</strong>{" "}
                      <span className="report-status">
                        {report.status || "New"}
                      </span>
                    </p>

                    {report.status !== "In Progress" &&
                      report.status !== "Resolved" &&
                      report.status !== "Closed" && (
                        <button
                          type="button"
                          className="btn btn-primary"
                          disabled={updatingReport === reportId}
                          onClick={() =>
                            handleApproveReport(reportId)
                          }
                        >
                          {updatingReport === reportId
                            ? "Approving..."
                            : "Approve / Mark In Progress"}
                        </button>
                      )}

                    <button
                      type="button"
                      className="btn btn-danger"
                      disabled={deletingReport === reportId}
                      onClick={() => handleDeleteReport(reportId)}
                    >
                      {deletingReport === reportId
                        ? "Deleting..."
                        : "Delete Report"}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
