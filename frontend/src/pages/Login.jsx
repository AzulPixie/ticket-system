import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, User, Ticket } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { showNotification } = useNotification();

    const [formData, setFormData] = useState({
    username: "",
    password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login(formData);

            showNotification("¡Bienvenido! Has iniciado sesión correctamente.");

            navigate("/dashboard");
        } catch (error) {
            const message =
            error.response?.data?.message ||
            "No se pudo iniciar sesión. Inténtalo nuevamente.";

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <div className="flex justify-center mb-6">
                    <div className="bg-blue-600 p-4 rounded-2xl">
                        <Ticket size={32} className="text-white" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Ticket Management
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Inicia sesión para continuar
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Nombre de usuario
                        </label>

                        <div className="relative">
                            <User
                            size={19}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Ingresa tu usuario"
                            required
                            autoComplete="username"
                            className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Contraseña
                    </label>

                    <div className="relative">
                        <LockKeyhole
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Ingresa tu contraseña"
                        required
                        autoComplete="current-password"
                        className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
                            {error}
                        </div>
                    )}

                    <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Iniciando sesión..." : "Iniciar sesión"}
                    </button>

                </form>

                <div className="text-center mt-6 text-sm text-slate-500">
                    ¿No tienes una cuenta?{" "}
                    <Link
                    to="/register"
                    className="text-blue-600 font-semibold hover:text-blue-700"
                    >
                        Regístrate aquí
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;