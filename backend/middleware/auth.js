import jwt from 'jsonwebtoken';
import { getUserById } from "../models/userModel.js";
import {
    AppError,
    InvalidCredentials,
    InvalidPermision, NotFound
} from "../utils/fail.js";

const authVerificationJWT = async (req, res, next) => {
    const ACCESS_TOKEN = process.env.JWT_SECRET;
    const authHeader = req.headers.authorization;

    try {
        if (!authHeader) {
            return next(new InvalidCredentials("Unauthorized!"));
        }

        // .split(" ")[1] extracts just the token string itself.
        const token = authHeader.split(" ")[1];

        if (!token) {
            return next(new InvalidCredentials("Unauthorized!"));
        }

        const verifyToken = jwt.verify(token, ACCESS_TOKEN);

        req.user = verifyToken;

        // Moves the request forward to the next middleware or controller in the chain.
        next();

    } catch (error) {
        if (error) return next(new InvalidPermision());

        if (error instanceof NotFound) {
            return next(new InvalidCredentials("Authentication failed: User no longer exists."));
        }
    }

}

export {authVerificationJWT};