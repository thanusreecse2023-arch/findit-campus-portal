
import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <p className="eyebrow">CAMPUS LOST & FOUND</p>

            <h1>
              Lost something?
              <br />
              <span>Let's find it.</span>
            </h1>

            <p className="hero-description">
              A simple place for students to find lost belongings
              and report items missing on campus.
            </p>

            <div className="hero-actions">
              <Link to="/items" className="btn btn-primary">
                Browse Found Items
              </Link>

              <Link to="/report-lost" className="btn btn-secondary">
                Report Lost Item
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-icon">🔎</div>
              <h2>FindIt</h2>
              <p>Lost today. Found tomorrow.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-features container">
        <div className="feature-card">
          <span>01</span>
          <h3>Browse Items</h3>
          <p>Explore items found around your campus.</p>
        </div>

        <div className="feature-card">
          <span>02</span>
          <h3>Search Easily</h3>
          <p>Find belongings using names and categories.</p>
        </div>

        <div className="feature-card">
          <span>03</span>
          <h3>Report Lost</h3>
          <p>Share details about something you lost.</p>
        </div>
      </section>
    </main>
  );
}
