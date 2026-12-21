import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/database.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
app.get("/", (req, res) => {
    res.json({
        message: "Ticket Management API",
        status: "Server running"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API funcionando correctamente",
        timestamp: new Date()
    });
});


app.use("/api/tickets", authMiddleware, ticketRoutes);
app.use("/api/auth", authRoutes);

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
            console.error("Error starting server:", error.message);
        process.exit(1);
    }
};

startServer();