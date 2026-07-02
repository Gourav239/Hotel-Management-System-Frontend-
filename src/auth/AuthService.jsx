import api from "../api/axios";

const login = async (data) => {
  const res = await api.post("/auth/login", data);

  const { jwt, userId, role } = res.data;

  localStorage.setItem("token", jwt);
  localStorage.setItem("userId", userId);
  localStorage.setItem("role", role);
 

  return res.data;
};

const signup = async (data) => {
  return await api.post("/auth/signup", data);
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
};

const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export default { login, signup, logout, isAuthenticated };
