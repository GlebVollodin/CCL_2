import express from "express"
import {
    addUserController,
    getAllUsersController,
    getUserController,
    softDeleteUserController,
    deleteUserController,
    updateUserController
} from '../controllers/userController.js'
import {authVerificationJWT} from '../middleware/auth.js'
import {isAdmin} from "../middleware/role.js";

const userRouter = express.Router()

userRouter.use(authVerificationJWT);
userRouter.post('/create', isAdmin, addUserController);
userRouter.get('/', isAdmin, getAllUsersController);
userRouter.get('/:id', isAdmin, getUserController);
userRouter.patch('/:id', updateUserController);
userRouter.patch('/delete/:id', softDeleteUserController);
userRouter.delete('/delete/:id', isAdmin, deleteUserController);

export {userRouter};