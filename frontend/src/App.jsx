import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Forecast from "./pages/Forecast";
import MapView from "./pages/MapView";
import Analytics from "./pages/AnalyticsPage";
import Reports from "./pages/Reports";
import Admin from "./pages/Admin";
import Login from "./pages/Login";

/* ======================
   ROOT ROUTER
====================== */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
}

/* ======================
   MAIN APP LAYOUT
====================== */
function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div style={styles.appContainer}>
      <Sidebar collapsed={collapsed} />

      <main style={styles.mainContent}>
        <Topbar toggleSidebar={() => setCollapsed(!collapsed)} />

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/forecast" element={<Forecast />} />
              <Route path="/map" element={<MapView />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/reports" element={<Reports />} />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <Admin />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

/* ======================
   STYLES
====================== */
const styles = {
  appContainer: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Inter', sans-serif",
    background: "#f1f5f9"
  },

  mainContent: {
    flex: 1,
    padding: "40px",
    background: "linear-gradient(135deg, #e0f2fe, #f8fafc)"
  }
};

export default App;