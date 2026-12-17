// STUB - owned by Worker 2 (Authentication). Keep this exported interface stable:
//   useAuth() -> { user, loading, login(email, password), register({name,email,password}), logout(), refreshUser() }
//   user = { id, name, email, initials, role, availability } | null ; loading = true while restoring a saved session
import React, { createContext, useContext } from "react";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const value = { user: null, loading: false, login: async () => {}, register: async () => {}, logout: async () => {}, refreshUser: async () => {} };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
