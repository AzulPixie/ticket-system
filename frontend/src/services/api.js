import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000,
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            error.response?.status === 401 &&
            !error.config?.url?.includes("/auth/login") &&
            !error.config?.url?.includes("/auth/register")
        ) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            delete api.defaults.headers.common.Authorization;

            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;