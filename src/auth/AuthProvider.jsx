import { useState, useEffect } from "react";
import AuthContext from "./AuthContext";
import AuthService from "./AuthService";

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUserId = localStorage.getItem("userId");
    const storedRole = localStorage.getItem("role");

    if (storedToken) {
      setToken(storedToken);
      setUserId(storedUserId);
      setRole(storedRole);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (credentials) => {
    const res = await AuthService.login(credentials);

    setToken(res.jwt);
    setUserId(res.userId);
    setRole(res.role);
    setIsAuthenticated(true);

    return res;
  };

  const signup = async (data) => {
    return await AuthService.signup(data);
  };

  const logout = () => {
    AuthService.logout();

    setToken(null);
    setUserId(null);
    setRole(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        userId,
        role,
        isAuthenticated,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;