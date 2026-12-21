import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
    const [notification, setNotification] = useState(null);
    const timerRef = useRef(null);

    const showNotification = useCallback((message, type = "success") => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        setNotification({ message, type });

        timerRef.current = setTimeout(() => {
            setNotification(null);
        }, 3000);
    }, []);

    const closeNotification = () => {
        clearTimeout(timerRef.current);
        setNotification(null);
    };

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}

            {notification && (
            <div
                className={`fixed right-5 top-5 z-[100] flex items-center justify-between gap-4 rounded-xl border p-4 text-sm font-medium shadow-lg ${
                notification.type === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
                role="status"
                aria-live="polite"
            >
                <span>{notification.message}</span>

                <button
                type="button"
                onClick={closeNotification}
                className="font-bold"
                >
                    ×
                </button>
            </div>
            )}
        </NotificationContext.Provider>
    );
};

export const useNotification = () => {
    const context = useContext(NotificationContext);

    if (!context) {
        throw new Error(
        "useNotification debe utilizarse dentro de NotificationProvider"
        );
    }

    return context;
};