import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const verifyToken = (req, res, next) => {
    let token;
    let authheader = req.header('Authorization');

    if (authheader && authheader.startsWith('Bearer ')) {
        token = authheader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ msg: "No token, authorization denied." });
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
            req.emp = decode.emp;
            next();
        } catch (error) {
            res.status(400).json({ msg: "Token is not valid." });
        }
    } else {
        return res.status(401).json({ msg: "No token, authorization denied." });
    }
}

export default verifyToken;