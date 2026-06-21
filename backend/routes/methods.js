import {Router} from "express";
import {authVerificationJWT} from '../middleware/auth.js'
import {isAdmin} from "../middleware/role.js";
import {
    createBrewingMethodController,
    getAllBrewingMethodsController,
    getBrewingMethodByIdController,
    deleteBrewingMethodController
} from '../controllers/brewingMethodController.js';
const methodRouter = Router();

/*
! Minwhile admin has access to create and delete new methods !
 */

methodRouter.use(authVerificationJWT);
methodRouter.post("/add", isAdmin, createBrewingMethodController);
methodRouter.get("/", getAllBrewingMethodsController);
methodRouter.get("/:id", getBrewingMethodByIdController);
methodRouter.delete("/:id", isAdmin, deleteBrewingMethodController);

export { methodRouter };