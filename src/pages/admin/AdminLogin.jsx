
import { useState } from "react";
import { useNavigate } from "react-router-dom";


import API_BASE_URL from "../../config/api";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed.");
      }

      // Store the authentication token for protected API requests.
      localStorage.setItem("findit_admin_token", data.token);

      // Keep the existing dashboard's login check compatible.
      localStorage.setItem("findit_admin_logged_in", "true");

      localStorage.setItem(
        "findit_admin_user",
        JSON.stringify(data.user)
      );

      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      setError(
        error.message === "Failed to fetch"
          ? "Cannot connect to the server. Make sure the backend is running."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background:
          "radial-gradient(circle at top right, #dcefe5, #f5f8f5 55%, #e8f0eb)",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "#ffffff",
          border: "1px solid #dce8df",
          borderRadius: "24px",
          padding: "clamp(24px, 5vw, 42px)",
          boxShadow: "0 24px 70px rgba(16, 65, 42, 0.12)",
        }}
      >
        <div
          style={{
            width: "58px",
            height: "58px",
            borderRadius: "18px",
            display: "grid",
            placeItems: "center",
            background: "#123f2b",
            color: "#ffffff",
            fontSize: "28px",
            fontWeight: "800",
            marginBottom: "24px",
          }}
        >
          F
        </div>

        <p
          style={{
            color: "#28734d",
            fontSize: "12px",
            fontWeight: "800",
            letterSpacing: "2px",
            margin: "0 0 10px",
          }}
        >
          FINDIT ADMINISTRATION
        </p>

        <h1
          style={{
            color: "#153b29",
            fontSize: "30px",
            margin: "0 0 10px",
          }}
        >
          Welcome back
        </h1>

        <p
          style={{
            color: "#718078",
            fontSize: "14px",
            lineHeight: "1.6",
            marginBottom: "28px",
          }}
        >
          Sign in to manage campus found items and student reports.
        </p>

        <form onSubmit={handleSubmit}>
          <label
            style={{
              display: "block",
              color: "#284b37",
              fontSize: "13px",
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            Admin email
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your admin email"
            autoComplete="username"
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px 15px",
              border: "1px solid #d6e2d9",
              borderRadius: "12px",
              marginBottom: "20px",
              fontSize: "14px",
              outlineColor: "#28734d",
            }}
          />

          <label
            style={{
              display: "block",
              color: "#284b37",
              fontSize: "13px",
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            Password
          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px 15px",
              border: "1px solid #d6e2d9",
              borderRadius: "12px",
              marginBottom: "20px",
              fontSize: "14px",
              outlineColor: "#28734d",
            }}
          />

          {error && (
            <div
              role="alert"
              style={{
                background: "#fff0ef",
                color: "#b42318",
                border: "1px solid #ffd0cb",
                padding: "12px",
                borderRadius: "10px",
                fontSize: "13px",
                marginBottom: "18px",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "12px",
              background: loading ? "#789b86" : "#174d32",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "800",
              cursor: loading ? "wait" : "pointer",
              boxShadow: "0 8px 20px rgba(23, 77, 50, 0.18)",
            }}
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#89958d",
            fontSize: "12px",
            marginTop: "26px",
          }}
        >
          Secure administrator access Â· FindIt Campus
        </p>
      </section>
    </main>
  );
}



