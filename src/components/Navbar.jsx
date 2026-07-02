import { Link, useNavigate } from "react-router-dom";
import useAuth from "../auth/useAuth";

const Navbar = () => {
  const { isAuthenticated, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.logoContainer}>
        <div style={styles.logo}>HM</div>

        <div>
          <h2 style={styles.title}>Hotel Management</h2>
          <p style={styles.subtitle}>Management System</p>
        </div>
      </Link>

      <div style={styles.right}>
        {!isAuthenticated ? (
          <>
            <Link to="/login" style={styles.loginBtn}>
              Login
            </Link>

            <Link to="/signup" style={styles.signupBtn}>
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <span
              style={{
                ...styles.role,
                background:
                  role === "ROLE_ADMIN" ? "#ef4444" : "#2d60cf",
              }}
            >
             ROLE :- {role === "ROLE_ADMIN" ? "ADMIN" : "USER"}
            </span>

            <button
              onClick={handleLogout}
              style={styles.logoutBtn}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    height: "75px",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(12px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
    boxShadow: "0 3px 15px rgba(0,0,0,0.08)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    textDecoration: "none",
  },

  logo: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "linear-gradient(135deg,#2563eb,#38bdf8)",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold",
    fontSize: "20px",
    boxShadow: "0 6px 18px rgba(37,99,235,.35)",
  },

  title: {
    margin: 0,
    color: "#1e293b",
    fontSize: "22px",
  },

  subtitle: {
    margin: 0,
    color: "#64748b",
    fontSize: "13px",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  loginBtn: {
    textDecoration: "none",
    color: "#2563eb",
    fontWeight: "600",
    padding: "10px 18px",
    borderRadius: "10px",
    transition: ".3s",
  },

  signupBtn: {
    textDecoration: "none",
    background: "#2563eb",
    color: "white",
    padding: "10px 20px",
    borderRadius: "10px",
    fontWeight: "600",
  },

  logoutBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },

  role: {
    color: "white",
    padding: "8px 16px",
    borderRadius: "20px",
    fontWeight: "bold",
    fontSize: "13px",
    letterSpacing: "1px",
  },
};

export default Navbar;