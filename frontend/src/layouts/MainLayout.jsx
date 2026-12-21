import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, PlusCircle, Ticket, LogOut, UserCircle, } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

const MainLayout = () => {
    const { user, logout } = useAuth();
    const { showNotification } = useNotification();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        showNotification("Has cerrado sesión correctamente.");
        navigate("/login");
    };

    const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
        isActive
        ? "bg-blue-50 text-blue-700"
        : "text-gray-600 hover:bg-gray-100"
    }`;

    return (
        <div className="min-h-screen bg-gray-50 md:flex">
            {/* Menú lateral */}
            <aside className="w-full border-b border-gray-200 bg-white p-4 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
                <div className="mb-6 flex items-center gap-3 px-2">
                    <div className="rounded-lg bg-blue-600 p-2 text-white">
                        <Ticket size={22} />
                    </div>

                    <div>
                        <h1 className="font-bold text-gray-900">
                            Ticket Manager
                        </h1>
                        <p className="text-xs text-gray-500">
                            Gestión de soporte
                        </p>
                    </div>
                </div>

                <nav className="flex gap-2 md:flex-col">
                    <NavLink to="/dashboard" className={linkClasses}>
                    <LayoutDashboard size={18} />
                    Dashboard
                    </NavLink>

                    <NavLink to="/tickets/new" className={linkClasses}>
                    <PlusCircle size={18} />
                    Nuevo ticket
                    </NavLink>
                </nav>
            </aside>

            {/* Contenido principal */}
            <div className="min-w-0 flex-1">
                <header className="flex min-h-16 flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-6 py-3">
                    <h2 className="font-semibold text-gray-800">
                        Panel de gestión
                    </h2>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <UserCircle size={22} className="text-gray-500" />

                            <div>
                                <p className="text-sm font-semibold text-gray-800">
                                    {user?.username}
                                </p>

                                <p className="text-xs text-gray-500">
                                    {user?.role === "admin" ? "Administrador" : "Usuario"}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
                        >
                            <LogOut size={17} />
                            Cerrar sesión
                        </button>
                    </div>
                </header>

                <main className="p-2 sm:p-4 lg:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;