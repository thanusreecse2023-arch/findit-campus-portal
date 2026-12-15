
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { API_ROOT } from "../config/api";
const API_URL = `${API_ROOT}/items`;

const categories = [
  "All",
  "Electronics",
  "Accessories",
  "Documents",
  "Bags",
  "Clothing",
  "Others",
];

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItems() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Could not load items.");
        }

        const result = await response.json();
        setItems(Array.isArray(result) ? result : result.data || []);
      } catch (err) {
        setError("Unable to connect to the server. Please check that your backend is running.");
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  const filteredItems = items.filter((item) => {
    const itemName = item.name || item.title || "";
    const itemCategory = item.category || "Others";
    const itemLocation = item.location || "";

    const matchesSearch =
      itemName.toLowerCase().includes(search.toLowerCase()) ||
      itemLocation.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || itemCategory === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="page-section container">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CAMPUS LOST & FOUND</p>
          <h1>Browse Found Items</h1>
          <p>Search for belongings that have been found on campus.</p>
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by item name or location..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="category-filter">
        {categories.map((itemCategory) => (
          <button
            key={itemCategory}
            type="button"
            className={
              category === itemCategory
                ? "category-button active"
                : "category-button"
            }
            onClick={() => setCategory(itemCategory)}
          >
            {itemCategory}
          </button>
        ))}
      </div>

      {loading && (
        <div className="empty-panel">
          <h3>Loading items...</h3>
          <p>Please wait a moment.</p>
        </div>
      )}

      {!loading && error && (
        <div className="empty-panel">
          <h3>Server connection unavailable</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && filteredItems.length === 0 && (
        <div className="empty-panel">
          <h3>No items found</h3>
          <p>Try another search or category.</p>
        </div>
      )}

      {!loading && !error && filteredItems.length > 0 && (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <article className="item-card" key={item._id || item.id}>
              <div className="item-image">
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

              <div className="item-card-content">
                <span className="item-status">
                  {item.status || "Found"}
                </span>

                <h3>{item.name || item.title || "Unnamed item"}</h3>

                <p>{item.category || "Others"}</p>

                <p className="item-location">
                  ðŸ“ {item.location || "Campus"}
                </p>

                <Link
                  to={`/items/${item._id || item.id}`}
                  className="btn btn-primary"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

