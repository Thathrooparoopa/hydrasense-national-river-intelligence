import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

/* ================================
   AUTH PROVIDER
================================ */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  /* ------------------------------
     Restore User On Refresh
  ------------------------------ */
  useEffect(() => {
    const storedUser = localStorage.getItem("hydrasense_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  /* ------------------------------
     LOGIN
  ------------------------------ */
  const login = (role) => {
    const newUser = {
      name: "HydraSense Officer",
      role: role, // "admin" or "analyst"
    };

    localStorage.setItem(
      "hydrasense_user",
      JSON.stringify(newUser)
    );

    setUser(newUser);
  };

  /* ------------------------------
     LOGOUT
  ------------------------------ */
  const logout = () => {
    localStorage.removeItem("hydrasense_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        setUser, // optional for advanced role switching
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* ================================
   CUSTOM HOOK
================================ */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}