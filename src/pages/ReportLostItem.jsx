
import React, { useState } from "react";
import { Link } from "react-router-dom";

import { API_ROOT } from "../config/api";
const API_URL = `${API_ROOT}/reports`;

const initialForm = {
  itemName: "",
  name: "",
  email: "",
  category: "Electronics",
  location: "",
  date: "",
  description: "",
};

export default function ReportLostItem() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);
    setIsSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not submit your report.");
      }

      setSuccess(true);
      setMessage("Your lost-item report has been submitted successfully!");
      setForm(initialForm);
    } catch (error) {
      setMessage(
        "Could not submit your report. Please make sure the backend server is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-section container">
      <div className="section-heading">
        <div>
          <p className="eyebrow">WE'RE HERE TO HELP</p>
          <h1>Report a Lost Item</h1>
          <p>
            Tell us about the item you lost so the campus team can help.
          </p>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {message && (
          <div className={success ? "form-message success" : "form-message error"}>
            {message}
          </div>
        )}

        <div className="form-grid">
          <label>
            Item Name *
            <input
              type="text"
              name="itemName"
              value={form.itemName}
              onChange={handleChange}
              placeholder="Example: Black backpack"
              required
            />
          </label>

          <label>
            Your Name *
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            Email Address *
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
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
            Last Seen Location *
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Example: Library, Block A"
              required
            />
          </label>

          <label>
            Date Lost
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
          </label>

          <label className="full-width">
            Description *
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the item and any identifying details..."
              rows="5"
              required
            />
          </label>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Lost Report"}
        </button>

        <p className="form-note">
          Already found your item?{" "}
          <Link to="/items">Browse found items</Link>
        </p>
      </form>
    </main>
  );
}

