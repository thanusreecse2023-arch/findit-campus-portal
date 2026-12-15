
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page-section container">
      <div className="empty-panel not-found">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>Oops! This page is missing.</h1>
        <p>
          The page you are looking for doesn't exist or may have moved.
        </p>

        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
