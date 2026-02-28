import { useState } from "react";
import { FiBell, FiMenu, FiChevronDown } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Topbar({ toggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.topbar}>
      {/* Left Section */}
      <FiMenu
        size={22}
        style={{ cursor: "pointer" }}
        onClick={toggleSidebar}
      />

      {/* Right Section */}
      <div style={styles.rightSection}>
        {/* Notifications */}
        <div style={styles.notification}>
          <FiBell size={20} />
          <span style={styles.badge}>3</span>
        </div>

        {/* Profile Section */}
        <div style={styles.profileContainer}>
          <div
            style={styles.profile}
            onClick={() => setOpen(!open)}
          >
            <div style={styles.avatar}>
              {user?.role?.charAt(0).toUpperCase()}
            </div>

            <div style={styles.userInfo}>
              <span style={styles.name}>
                {user?.name || "User"}
              </span>
              <span style={styles.role}>
                {user?.role}
              </span>
            </div>

            <FiChevronDown size={16} />
          </div>

          {/* Dropdown */}
          {open && (
            <div style={styles.dropdown}>
              <button
                style={styles.dropdownItem}
                onClick={() => navigate("/profile")}
              >
                Profile
              </button>

              <button
                style={styles.dropdownItem}
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  topbar: {
    height: "60px",
    background: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 25px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
    marginBottom: "30px"
  },

  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "25px"
  },

  notification: {
    position: "relative",
    cursor: "pointer"
  },

  badge: {
    position: "absolute",
    top: "-6px",
    right: "-8px",
    background: "#ef4444",
    color: "white",
    fontSize: "12px",
    padding: "2px 6px",
    borderRadius: "50%"
  },

  profileContainer: {
    position: "relative"
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer"
  },

  avatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
  },

  userInfo: {
    display: "flex",
    flexDirection: "column",
    fontSize: "12px"
  },

  name: {
    fontWeight: "600"
  },

  role: {
    color: "#64748b"
  },

  dropdown: {
    position: "absolute",
    top: "55px",
    right: "0",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    padding: "10px",
    width: "140px"
  },

  dropdownItem: {
    width: "100%",
    padding: "8px 10px",
    background: "none",
    border: "none",
    textAlign: "left",
    cursor: "pointer",
    borderRadius: "6px"
  }
};

export default Topbar;