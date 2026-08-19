import {
    findUserByEmail,
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    softDeleteUser,
    deleteUser
} from '../models/userModel.js';
import {
    AppError,
    ValidationError
} from "../utils/fail.js";
import path from 'path';

/*
Methods:
    * addUserController,
    * getAllUsersController,
    * getUserController,
    * updateUserController,
    * uploadAvatarController,
    * softDeleteUserController,
    * deleteUserController
Brief description:
    Manages user-related API operations including creation, profile updates, avatar uploads via express-fileupload, and account deletion (both soft and hard deletes).

TODO: Implement full validation for all possible input arguments and edge cases to return specific client errors (e.g., 400 Bad Request) instead of generic 500 Internal Server Errors.
*/


const addUserController = async (req, res, next) => {
    const {name, nick_name, email, password_hash, role='user', avatar} = req.body;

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
    const id = req.user.id;
    const updateFields = req.body

    try {
        const result = await updateUser({id, updateFields})
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}
const uploadAvatarController = async (req, res, next) => {
    const userId = req.user.id;

    if (!req.files || !req.files.avatar) {
        return res.status(400).json({ message: "Avatar file is required" });
    }

    const avatar = req.files.avatar;

    if (!avatar.mimetype.startsWith('image/')) {
        return res.status(400).json({ message: "File must be an image" });
    }

    const filename = `${Date.now()}_${avatar.name.replace(/\s+/g, '_')}`;

    const uploadPath = path.join(process.cwd(), 'uploads', filename);

    try {
        // 5. Move the file using express-fileupload's built-in method
        await avatar.mv(uploadPath);

        // 6. Save the relative path in the database so the frontend can easily fetch it
        const avatarUrl = `/uploads/${filename}`;
        const updatedUser = await updateAvatar({ id: userId, avatarUrl });

        return res.status(200).json({
            message: "Avatar uploaded successfully",
            avatar_url: avatarUrl,
            user: updatedUser,
        });

    } catch (err) {
        next(err);
    }
};

const softDeleteUserController = async (req, res, next) => {
    try {
        const result = await softDeleteUser({id: req.user.id});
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