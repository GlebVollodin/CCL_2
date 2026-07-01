import {Router} from "express";
import {authVerificationJWT} from '../middleware/auth.js'
import {isAdmin} from "../middleware/role.js";
import {
    createBrewingMethodController,
    getAllBrewingMethodsController,
    getBrewingMethodByIdController,
    deleteBrewingMethodController,
    createDescriptionMethodController, getAllDescriptionMethodsController, getDescriptionMethodByIdController
} from '../controllers/brewingMethodController.js';
const methodRouter = Router();

/*
! Minwhile admin has access to create and delete new methods !
 */

methodRouter.use(authVerificationJWT);
// Returns methods with description
methodRouter.get('/descriptions', isAdmin, getAllDescriptionMethodsController);
methodRouter.post('/add-description', isAdmin, createDescriptionMethodController);
methodRouter.get('/descriptions/:id', getDescriptionMethodByIdController);

methodRouter.post("/add", isAdmin, createBrewingMethodController);
methodRouter.get("/", getAllBrewingMethodsController);
methodRouter.get("/:id", getBrewingMethodByIdController);
methodRouter.delete("/:id", isAdmin, deleteBrewingMethodController);


export { methodRouter };