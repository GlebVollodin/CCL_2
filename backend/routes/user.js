import express from "express"
import {
    addUserController,
    getAllUsersController,
    getUserController,
    softDeleteUserController,
    deleteUserController,
    updateUserController
} from '../controllers/userController.js'

const user = express.Router()

user.post('/create', addUserController);
user.get('/', getAllUsersController);
user.get('/:id', getUserController);
user.patch('/:id', updateUserController);
user.patch('/delete/:id', softDeleteUserController);
user.delete('/delete/:id', deleteUserController);

export {user};