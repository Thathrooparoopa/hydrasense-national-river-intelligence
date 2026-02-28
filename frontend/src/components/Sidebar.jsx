import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiTrendingUp,
  FiMap,
  FiBarChart2,
  FiFileText,
  FiSettings
} from "react-icons/fi";

function Sidebar({ collapsed }) {
  return (
    <div
      style={{
        ...styles.sidebar,
        width: collapsed ? "80px" : "240px",
      }}
    >
      <h2 style={styles.logo}>
        {!collapsed ? "🌊 AquaIntel" : "🌊"}
      </h2>

      <nav style={styles.nav}>
        <SidebarItem to="/" icon={<FiHome />} label="Dashboard" collapsed={collapsed} />
        <SidebarItem to="/forecast" icon={<FiTrendingUp />} label="Forecast" collapsed={collapsed} />
        <SidebarItem to="/map" icon={<FiMap />} label="Map View" collapsed={collapsed} />
        <SidebarItem to="/analytics" icon={<FiBarChart2 />} label="Analytics" collapsed={collapsed} />
        <SidebarItem to="/reports" icon={<FiFileText />} label="Reports" collapsed={collapsed} />
        <SidebarItem to="/admin" icon={<FiSettings />} label="Admin" collapsed={collapsed} />
      </nav>
    </div>
  );
}
function SidebarItem({ to, icon, label, collapsed }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...styles.link,
        background: isActive ? "rgba(255,255,255,0.35)" : "transparent",
        boxShadow: isActive ? "0 6px 15px rgba(0,0,0,0.1)" : "none",
      })}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateX(6px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateX(0px)")
      }
    >
      <span style={styles.icon}>{icon}</span>
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
}



const styles = {
  sidebar: {
    minHeight: "100vh",
    padding: "30px 20px",
    background: "linear-gradient(180deg, #b2f5ea, #e0f2fe)",
borderRight: "1px solid rgba(0,0,0,0.05)",
    boxShadow: "2px 0 15px rgba(0,0,0,0.05)",
    transition: "all 0.25s ease",
  },

  logo: {
    marginBottom: "40px",
    fontSize: "22px",
    fontWeight: "700",
    color: "#1e3a8a",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
link: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "12px 16px",
  borderRadius: "12px",
  textDecoration: "none",
  color: "#1e3a8a",
  fontWeight: "500",
  transition: "all 0.25s ease",  // ← THIS enables smooth movement
},
  

  icon: {
    fontSize: "18px",
  },
};

export default Sidebar;