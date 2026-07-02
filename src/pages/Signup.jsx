import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../auth/useAuth";

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signup(form);
      navigate("/login");
    } catch (err) {
      setError("Signup failed. Username may already exist.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundCircle1}></div>
      <div style={styles.backgroundCircle2}></div>

      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>
          Join the Hotel Management System
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Create Account
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #00c6ff 0%, #0072ff 50%, #7f7fd5 100%)",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Segoe UI, sans-serif",
  },

  backgroundCircle1: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.18)",
    top: "-80px",
    left: "-80px",
    filter: "blur(8px)",
  },

  backgroundCircle2: {
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    bottom: "-70px",
    right: "-70px",
    filter: "blur(8px)",
  },

  card: {
    width: "390px",
    padding: "40px",
    borderRadius: "22px",
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.3)",
    boxShadow: "0 20px 45px rgba(0,0,0,0.2)",
    color: "#fff",
    zIndex: 10,
  },

  title: {
    margin: 0,
    textAlign: "center",
    fontSize: "32px",
    fontWeight: "700",
  },

  subtitle: {
    textAlign: "center",
    opacity: 0.9,
    marginBottom: "30px",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    outline: "none",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    background: "#ffffff",
    color: "#0072ff",
    transition: "0.3s",
  },

  footer: {
    textAlign: "center",
    marginTop: "20px",
    color: "#fff",
  },

  link: {
    color: "#fff",
    fontWeight: "bold",
    textDecoration: "none",
  },

  error: {
    color: "#ffe0e0",
    textAlign: "center",
    marginBottom: "15px",
  },
};

export default Signup;