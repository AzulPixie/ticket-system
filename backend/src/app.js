import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();

// Middlewares globales
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Ruta de bienvenida
app.get("/", (req, res) => {
  res.json({
    message: "Ticket Management API",
    status: "Server running"
  });
});

// Ruta de salud del servidor
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API funcionando correctamente",
    timestamp: new Date()
  });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});