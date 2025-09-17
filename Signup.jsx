import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    setErrorMsg("");
    setSuccessMsg("");

    if (!email || !username || !password || !confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    // ✅ You can replace this with an API call later
    setSuccessMsg("Signup successful! Redirecting to login...");
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1>2025 EVENT</h1>
      </div>

      <div style={styles.container}>
        <div style={styles.signupBox}>
          <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Signup</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={styles.input}
          />

          {errorMsg && <p style={styles.errorMsg}>{errorMsg}</p>}
          {successMsg && <p style={styles.successMsg}>{successMsg}</p>}

          <button style={styles.signupButton} onClick={handleSignup}>
            Signup
          </button>

          <p style={styles.redirectText}>
            Already have an account?{" "}
            <span
              style={styles.link}
              onClick={() => navigate("/")}
            >
              Login here
            </span>
          </p>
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
  },
  signupBox: {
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
  signupButton: {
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
  errorMsg: {
    color: "red",
    textAlign: "center",
    fontSize: "0.9rem",
  },
  successMsg: {
    color: "green",
    textAlign: "center",
    fontSize: "0.9rem",
  },
  redirectText: {
    textAlign: "center",
    marginTop: "15px",
    fontSize: "0.9rem",
  },
  link: {
    color: "#007bff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
