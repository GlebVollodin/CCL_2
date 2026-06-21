import { Router } from "express";
import { authVerificationJWT } from "../middleware/auth.js";
import { isAdmin } from "../middleware/role.js";
import {
    createCoffeeBeansController,
    getAllCoffeeBeansController,
    getAllBeansByUserIdController,
    getCoffeeBeansByIdController,
    deleteCoffeeBeansController
} from "../controllers/coffeeBeansController.js";

const coffeeRouter = Router();

/*
! Minwhile admin has access to create and delete coffee packages !
 */

coffeeRouter.use(authVerificationJWT);
coffeeRouter.post("/add", isAdmin, createCoffeeBeansController);
coffeeRouter.get("/all_beans", getAllCoffeeBeansController);
coffeeRouter.get("/", getAllBeansByUserIdController);
coffeeRouter.get("/:id", getCoffeeBeansByIdController);
coffeeRouter.delete("/:id", isAdmin, deleteCoffeeBeansController);

export { coffeeRouter };