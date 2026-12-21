import { createContext, useContext, useState,  useEffect, } from "react";
import { loginUser, getCurrentUser } from "../services/authService";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    const setAuthToken = (authToken) => {
    if (authToken) {
        api.defaults.headers.common.Authorization =
        `Bearer ${authToken}`;
    } else {
        delete api.defaults.headers.common.Authorization;
    }
    };

    useEffect(() => {
        const restoreSession = async () => {
            const savedToken = localStorage.getItem("token");

            if (!savedToken) {
                setLoading(false);
                return;
            }

            try {
                setAuthToken(savedToken);

                const response = await getCurrentUser();

                setToken(savedToken);
                setUser(response.user);

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.user)
                );
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                setAuthToken(null);
                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        restoreSession();
    }, []);

    const login = async (credentials) => {
        const response = await loginUser(credentials);

        const receivedToken = response.token;
        const receivedUser = response.user;

        localStorage.setItem("token", receivedToken);
        localStorage.setItem("user", JSON.stringify(receivedUser));

        setAuthToken(receivedToken);

        setToken(receivedToken);
        setUser(receivedUser);

        return receivedUser;
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setAuthToken(null);

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: Boolean(token && user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
};