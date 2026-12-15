
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { API_ROOT } from "../config/api";
const API_URL = `${API_ROOT}/items`;

export default function ItemDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItem() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load items");
        }

        const result = await response.json();
        const items = Array.isArray(result) ? result : result.data || [];

        const foundItem = items.find(
          (entry) => String(entry._id || entry.id) === String(id)
        );

        setItem(foundItem || null);
      } catch (err) {
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    }

    loadItem();
  }, [id]);

  if (loading) {
    return (
      <main className="page-section container">
        <div className="empty-panel">
          <h2>Loading item details...</h2>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-section container">
        <div className="empty-panel">
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <Link to="/items" className="btn btn-primary">
            Back to Items
          </Link>
        </div>
      </main>
    );
  }

  if (!item) {
    return (
      <main className="page-section container">
        <div className="empty-panel">
          <h2>Item not found</h2>
          <p>This item may have been removed.</p>
          <Link to="/items" className="btn btn-primary">
            Browse Items
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-section container">
      <Link to="/items" className="back-link">
        â† Back to Browse Items
      </Link>

      <div className="details-layout">
        <div className="details-image">
          {item.image || item.imageUrl ? (
            <img
              src={item.image || item.imageUrl}
              alt={item.name || item.title || "Found item"}
            />
          ) : (
            <div className="image-placeholder">
              <span>FindIt</span>
            </div>
          )}
        </div>

        <div className="details-content">
          <span className="item-status">{item.status || "Found"}</span>

          <h1>{item.name || item.title || "Unnamed item"}</h1>

          <p className="details-category">
            {item.category || "Others"}
          </p>

          <div className="details-info">
            <p>
              <strong>Found at:</strong> {item.location || "Campus"}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {item.date
                ? new Date(item.date).toLocaleDateString()
                : "Not specified"}
            </p>

            <p>
              <strong>Description:</strong>
            </p>

            <p>{item.description || "No description provided."}</p>
          </div>

          <div className="details-notice">
            <h3>Is this your item?</h3>
            <p>
              Please contact the campus administration and provide
              details to verify ownership before collecting it.
            </p>
          </div>

          <Link to="/report-lost" className="btn btn-primary">
            Report a Lost Item
          </Link>
        </div>
      </div>
    </main>
  );
}

