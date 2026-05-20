import express from "express"
import {addUserController} from '../controllers/userController.js'

const user = express.Router()

user.get('/', addUserController)

export {user};