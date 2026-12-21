import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const register = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "El usuario y la contraseña son obligatorios.",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "La contraseña debe tener al menos 8 caracteres.",
            });
        }

        const normalizedUsername = username.trim().toLowerCase();

        if (normalizedUsername.length < 3 || normalizedUsername.length > 20) {
            return res.status(400).json({
                message: "El usuario debe tener entre 3 y 20 caracteres.",
            });
        }

        const existingUser = await User.findOne({
            username: normalizedUsername,
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Ese nombre de usuario ya está registrado.",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            username: normalizedUsername,
            password: hashedPassword,
            role: "user",
        });

        return res.status(201).json({
            message: "Usuario registrado correctamente.",
            user: {
            id: newUser._id,
            username: newUser.username,
            role: newUser.role,
            },
        });
        } catch (error) {
        console.error("Error al registrar usuario:", error);

        return res.status(500).json({
            message: "No se pudo registrar el usuario.",
        });
        }
    };

    export const login = async (req, res) => {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({
                    message: "El usuario y la contraseña son obligatorios.",
                });
            }

            const normalizedUsername = username.trim().toLowerCase();

            const user = await User.findOne({
                username: normalizedUsername,
            }).select("+password");

            if (!user) {
                return res.status(401).json({
                    message: "Usuario o contraseña incorrectos.",
                });
            }

            const passwordIsValid = await bcrypt.compare(
                password,
                user.password
            );

            if (!passwordIsValid) {
                return res.status(401).json({
                    message: "Usuario o contraseña incorrectos.",
                });
            }

            if (!process.env.JWT_SECRET) {
                throw new Error("JWT_SECRET no está configurado.");
            }

            const token = jwt.sign(
                {
                    id: user._id,
                    role: user.role,
                },
                    process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
                }
            );

            return res.status(200).json({
                message: "Inicio de sesión exitoso.",
                token,
                user: {
                    id: user._id,
                    username: user.username,
                    role: user.role,
                },
            });
        } catch (error) {
            console.error("Error al iniciar sesión:", error);

            return res.status(500).json({
                message: "No se pudo iniciar sesión.",
            });
        }
};

export const getMe = (req, res) => {
    return res.status(200).json({
        user: {
            id: req.user.id,
            username: req.user.username,
            role: req.user.role,
        },
    });
};