import { BrowserRouter, Routes, Route, Navigate, } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import CreateTicket from "./pages/CreateTicket";
import EditTicket from "./pages/EditTicket";
import { NotificationProvider } from "./context/NotificationContext";

function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/tickets/new"
              element={<CreateTicket />}
            />

            <Route
              path="/tickets/edit/:id"
              element={<EditTicket />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </NotificationProvider>
  );
}

export default App;