const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.emp.role)) {
            return res.status(403).json({ msg: "Access denied: Insufficient permissions." });
        }
        next();
    }
}

export default authorizeRoles;