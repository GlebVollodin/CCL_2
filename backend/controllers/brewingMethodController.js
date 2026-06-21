import {
    addBrewingMethod,
    getAllMethods,
    getMethodById,
    deleteMethod
} from '../models/brewingMethodModel.js';
import {AppError, ValidationError} from "../utils/fail.js";

const createBrewingMethodController = async (req, res, next) => {
    const userId = req.user.id;

    const {
        method_name,
        brewing_type,
        temperature,
        grind_size,
        dose,
        water_grams,
        description,
        ritual_steps,
        image
    } = req.body;

    if (dose <= 0 || water_grams < 0) {
        return next(new ValidationError("Dose must be greater than 0 and water amount cannot be negative."));
    } else {
        try {
            const result = await addBrewingMethod({
                created_by_user_id: userId,
                method_name,
                brewing_type,
                temperature,
                grind_size,
                dose,
                water_grams,
                description,
                ritual_steps,
                image
            });
            res.status(201).json(result);
        } catch (err) {
            next(err);
        }
    }
};

const getAllBrewingMethodsController = async (req, res, next) => {
    try {
        const result = await getAllMethods();
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const getBrewingMethodByIdController = async (req, res, next) => {
    const id = req.params.id;
    const userId = req.user.id;

    try {
        const result = await getMethodById({ id, created_by_user_id: userId });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const deleteBrewingMethodController = async (req, res, next) => {
    const id = req.params.id;
    const userId = req.user.id

    try {
        const result = await deleteMethod({ id, created_by_user_id: userId });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

export {
    createBrewingMethodController,
    getAllBrewingMethodsController,
    getBrewingMethodByIdController,
    deleteBrewingMethodController
};