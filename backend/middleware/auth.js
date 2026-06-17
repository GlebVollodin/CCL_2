import jwt from 'jsonwebtoken';
import {
    InvalidCredentials,
    InvalidPermision
} from "../utils/fail.js";

const authVerificationJWT = async (req, res, next) => {
    const ACCESS_TOKEN = process.env.JWT_SECRET;
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return next(new InvalidCredentials("Unauthorized!"));
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return next(new InvalidCredentials("Unauthorized!"));
    }

    jwt.verify(token, ACCESS_TOKEN, (err, payload) => {
        if (err) return next(new InvalidPermision());

        req.user = payload;
        next();
    })

}

export {authVerificationJWT};