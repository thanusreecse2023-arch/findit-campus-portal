
import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h3>FindIt</h3>
          <p>Helping our campus reunite people with their belongings.</p>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} FindIt · Campus Lost & Found
        </p>
      </div>
    </footer>
  );
}
