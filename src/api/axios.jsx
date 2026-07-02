import axios from "axios";

const api = axios.create({
    baseURL: "https://hotel-management-system-backend-production-c08f.up.railway.app/api",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    const isAuthRequest =
        config.url === "/auth/login" ||
        config.url === "/auth/signup";

    if (token && !isAuthRequest) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
