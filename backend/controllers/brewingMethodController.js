import {
    addBrewingMethod,
    getAllMethods,
    getMethodById,
    deleteMethod
} from '../models/brewingMethodModel.js';
import { AppError } from "../utils/fail.js";

const createBrewingMethodController = async (req, res, next) => {
    const {
        created_by_user_id,
        method_name,
        brewing_type,
        temperature,
        grind_size,
        dose,
        watter_grams,
        description,
        ritual_steps,
        image
    } = req.body;

    try {
        const result = await addBrewingMethod({
            created_by_user_id,
            method_name,
            brewing_type,
            temperature,
            grind_size,
            dose,
            watter_grams,
            description,
            ritual_steps,
            image
        });
        res.status(201).json(result);
    } catch (err) {
        next(err);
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

    try {
        const result = await getMethodById({ id });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const deleteBrewingMethodController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await deleteMethod({ id });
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