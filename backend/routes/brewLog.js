import {Router} from "express";
import {authVerificationJWT} from "../middleware/auth.js";
import {
    createBrewLogController,
    getAllBrewLogsController,
    getBrewLogByIdController,
    deleteBrewLogController,
} from "../controllers/brewLogController.js";

const brewLogRouter = Router();

brewLogRouter.use(authVerificationJWT);
brewLogRouter.post("/add", createBrewLogController);
brewLogRouter.get("/", getAllBrewLogsController);
brewLogRouter.get("/:id", getBrewLogByIdController);
brewLogRouter.delete("/:id", deleteBrewLogController);

export { brewLogRouter };