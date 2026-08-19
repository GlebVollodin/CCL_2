import {
    addBrewingMethod,
    getAllMethods,
    getMethodById,
    deleteMethod,
} from '../models/brewingMethodModel.js';
import {
    addDescriptionMethod,
    getAllDescriptionMethods,
    getDescriptionMethodById
} from '../models/methodDescriptionModel.js';
import { AppError, ValidationError } from "../utils/fail.js";

/*
Methods:
    * createBrewingMethodController,
    * getAllBrewingMethodsController,
    * getBrewingMethodByIdController,
    * deleteBrewingMethodController,
    * createDescriptionMethodController,
    * getAllDescriptionMethodsController,
    * getDescriptionMethodByIdController
Brief description:
    Manages HTTP requests related to brewing methods and their detailed descriptions, validating input parameters and routing data to the respective models.

TODO: Implement full validation for all possible input arguments and edge cases to return specific client errors (e.g., 400 Bad Request) instead of generic 500 Internal Server Errors.
*/


const createBrewingMethodController = async (req, res, next) => {
    const userId = req.user.id;

    let {
        method_name,
        brewing_type,
        method_description,
        method_characteristics
    } = req.body;

    if (method_characteristics === undefined) {
        method_characteristics = null;
    }
    else if (typeof method_characteristics === 'object') {
        method_characteristics = JSON.stringify(method_characteristics);
    } try {
            const result = await addBrewingMethod({
                created_by_user_id: userId,
                method_name,
                brewing_type,
                method_description,
                method_characteristics
            });
            res.status(201).json(result);
        } catch (err) {
            next(err);
        }
};

const getAllBrewingMethodsController = async (req, res, next) => {
    const userId = req.user.id;

    try {
        const result = await getAllMethods({created_by_user_id: userId});
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const getBrewingMethodByIdController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await getMethodById({ id });
        res.status(200).json(result[0]);
    } catch (err) {
        next(err);
    }
};

const deleteBrewingMethodController = async (req, res, next) => {
    const id = req.params.id;
    const userId = req.user.id;

    try {
        const result = await deleteMethod({ id, created_by_user_id: userId });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const createDescriptionMethodController = async (req, res, next) => {
    const userId = req.user.id;

    let {
        method_id,
        temperature,
        grind_size,
        dose,
        water_grams,
        params_description,
        ritual_steps
    } = req.body;

    if (!method_id) {
        return next(new ValidationError("method_id is required to create a description."));
    }
    if (dose <= 0 || water_grams <= 0) {
        return next(new ValidationError("Dose and water amount must be greater than 0."));
    }

    if (params_description === undefined) {
        params_description = null;
    } else if (typeof params_description === 'object') {
        params_description = JSON.stringify(params_description);
    }

    if (ritual_steps === undefined) {
        ritual_steps = null;
    } else if (typeof ritual_steps === 'object') {
        ritual_steps = JSON.stringify(ritual_steps);
    } try {
        const result = await addDescriptionMethod({
            created_by_user_id: userId,
            method_id,
            temperature,
            grind_size,
            dose,
            water_grams,
            params_description,
            ritual_steps
        });
        res.status(201).json(result);
    } catch (err) {
        next(err);
    }
};

const getAllDescriptionMethodsController = async (req, res, next) => {
    try {
        const result = await getAllDescriptionMethods();
        res.status(200).json(result);
    } catch (err) {
        console.log(res)
        next(err);
    }
};

const getDescriptionMethodByIdController = async (req, res, next) => {
    const id = req.params.id;
    console.log(req.params.id)
    try {
        const result = await getDescriptionMethodById({ id });
        res.status(200).json(result);
    } catch (err) {
        console.log(res)
        next(err);
    }
};
export {
    createBrewingMethodController,
    getAllBrewingMethodsController,
    getBrewingMethodByIdController,
    deleteBrewingMethodController,
    createDescriptionMethodController,
    getAllDescriptionMethodsController,
    getDescriptionMethodByIdController
};