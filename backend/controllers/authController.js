import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
    findUserByEmail,
    addUser
} from '../models/userModel.js';
import {
    AppError,
    InvalidCredentials,
    ValidationError
} from "../utils/fail.js";

/*
Methods:
    * registerUser,
    * loginUser
Brief description:
    Handles user authentication, including user registration with password hashing and user login with JWT token generation.

TODO: Implement full validation for all possible input arguments and edge cases to return specific client errors (e.g., 400 Bad Request) instead of generic 500 Internal Server Errors.
*/


const registerUser = async (req, res, next) => {
    const {name, nick_name, email, password_hash} = req.body

    const errors = []

    if (!name || !email || !password_hash) {
        errors.push("name, email and password are required!")
    }

    if (errors.length > 0) {
        return next(new ValidationError(errors))
    } else {
        try {
            const existSameEmail = await findUserByEmail({email})

            if (existSameEmail) {
                return next(new AppError(409, 'User already exists!'))
            }

            const hashedPassword = await bcrypt.hash(password_hash, 10);

            const createUser = await addUser({
                name,
                nick_name,
                email,
                password_hash: hashedPassword
            })

            return res.status(201).json({message: 'User successfully registred!!'})
        } catch (err) {
            next(err)
        }
    }
}

const loginUser = async (req, res, next) => {
    const {email, password} = req.body

    // console.log(email)

    const errors = []

    if (!email || !password) {
        errors.push("email and password are required!")
    }
    if (errors.length > 0) {
        return next(new ValidationError(errors))
    }
    else {
        try {
            const user = await findUserByEmail({email})

            if (!user) {
                return next(new InvalidCredentials())
            }

            const validPassword = await bcrypt.compare(password, user.password_hash)

            if (!validPassword) {
                return next(new InvalidCredentials())
            }

            if (Boolean(user.deleted) === true) {
                return next(new InvalidCredentials())
            }
            else {

                const payload = {
                    id: user.id,
                    email: user.email,
                    name: user.nick_name ? user.nick_name : user.name,
                    role: user.role,
                }

                const options = {
                    algorithm: 'HS256',
                    expiresIn: '10s',
                }

                const token = jwt.sign(payload, process.env.JWT_SECRET, options)
                return res.status(200).json({message: "User successfully logined!", token :token})
            }
        } catch (err) {
            next(err);
        }
    }
};

export {
    registerUser,
    loginUser
};