const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: "No autorizado. Debes iniciar sesión.",
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "No tienes permisos para realizar esta acción.",
            });
        }

        next();
    };
};

export default authorizeRoles;