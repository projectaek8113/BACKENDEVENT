import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    // ✅ Hardcoded admin login
    if (username === "elangovan" && password === "0810") {
      navigate("/admin");
      return;
    }

    setErrorMsg("Invalid credentials.");
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1>2025 EVENT</h1>
      </div>

      <div style={styles.container}>
        {/* Admin Login Box */}
        <div style={styles.loginBox}>
          <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Admin Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          {errorMsg && <p style={styles.errorMsg}>{errorMsg}</p>}

          <button style={styles.adminButton} onClick={handleLogin}>
            Login
          </button>
        </div>

        {/* Student Login Box */}
        <div style={styles.loginBox}>
          <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Student Login</h2>
          <button
            style={styles.studentButton}
            onClick={() => navigate("/student")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f4f9",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "black",
    color: "aliceblue",
    padding: "20px",
    textAlign: "center",
    fontSize: "1.8rem",
    fontWeight: "bold",
  },
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "60px",
    gap: "25px",
  },
  loginBox: {
    backgroundColor: "white",
    border: "2px solid black",
    borderRadius: "10px",
    padding: "30px 40px",
    width: "350px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  adminButton: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "0.3s ease",
  },
  studentButton: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1.1rem",
    fontWeight: "bold",
    boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
    transition: "0.3s ease",
  },
  errorMsg: {
    color: "red",
    textAlign: "center",
    fontSize: "0.9rem",
  },
};
