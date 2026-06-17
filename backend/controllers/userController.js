import {
    findUserByEmail,
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    softDeleteUser,
    deleteUser
} from '../models/userModel.js';
import {AppError, ValidationError} from "../utils/fail.js";


const addUserController = async (req, res, next) => {
    const {name, nick_name, email, password_hash, role, avatar} = req.body;

    const errors = []

    if (!name || !email || !password_hash) {
        errors.push('name, email and password are required!');
    }

    if (errors.length > 0) {
        return next(new ValidationError(errors));
    }
    else {
        try{
            const checkEmail = await findUserByEmail({email});

            if (checkEmail) {
                return next(new AppError(409, "Email already exists!"));
            }
            const result = await addUser({name, nick_name, email, password_hash, role, avatar})
            res.status(201).json(result)
        }
        catch (err) {
            next(err);
        }
    }
}

const getAllUsersController = async (req, res, next) => {
    try {
        const result = await getAllUsers();

        res.status(200).json(result)
    } catch (err) {
        next(err);
    }
}

const getUserController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await getUserById({id});
        res.status(200).json(result)
    } catch (err) {
        next(err);
    }
};

const updateUserController = async (req, res, next) => {
    const id = req.params.id;
    const updateFields = req.body

    try {
        const result = await updateUser({id, updateFields})
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}

const softDeleteUserController = async (req, res, next) => {
    // const {id} = req.user.id;

    try {
        const result = await softDeleteUser({id: req.params.id});
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}

const deleteUserController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await deleteUser({id});
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}

export {
    addUserController,
    getAllUsersController,
    getUserController,
    updateUserController,
    softDeleteUserController,
    deleteUserController
};