import "dotenv/config";
import bcrypt from "bcryptjs";
import connectDB from "../config/database.js";
import User from "../models/User.js";

const createAdmin = async () => {
    try {
        const username = process.env.ADMIN_USERNAME;
        const password = process.env.ADMIN_PASSWORD;

        if (!username || !password) {
            throw new Error(
            "Debes configurar ADMIN_USERNAME y ADMIN_PASSWORD en el archivo .env"
            );
        }

        if (password.length < 8) {
            throw new Error("La contraseña debe tener al menos 8 caracteres.");
        }

        await connectDB();

        const normalizedUsername = username.trim().toLowerCase();

        const existingAdmin = await User.findOne({
            username: normalizedUsername,
        });

        if (existingAdmin) {
            console.log("Ese usuario ya existe. No se creó otra cuenta.");
            process.exitCode = 0;
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({
            username: normalizedUsername,
            password: hashedPassword,
            role: "admin",
        });

        console.log("Administrador creado correctamente.");
    } catch (error) {
        console.error("Error al crear el administrador:", error.message);
        process.exitCode = 1;
    } finally {
        const mongoose = await import("mongoose");
        await mongoose.default.connection.close();
    }
};

createAdmin();