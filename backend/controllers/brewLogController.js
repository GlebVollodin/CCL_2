import {
    addNewBrewLog,
    getAllBrewinglogs,
    getBrewLogById,
    deleteBrewLog
} from '../models/brewLogModel.js';
import {
    AppError,
    ValidationError
} from "../utils/fail.js";

/*
Methods:
    * createBrewLogController,
    * getAllBrewLogsController,
    * getBrewLogByIdController,
    * deleteBrewLogController
Brief description:
    Manages API requests for users' personal brew logs, handling validation for brewing parameters (like temperature, water grams, taste rating) and interacting with the brew log model.

TODO: Implement full validation for all possible input arguments and edge cases to return specific client errors (e.g., 400 Bad Request) instead of generic 500 Internal Server Errors.
*/


const createBrewLogController = async (req, res, next) => {
    const userId = req.user.id;

    const {
        title,
        method_name,
        temperature,
        grind_size,
        dose,
        water_grams,
        taste_rating,
        testing_notes
    } = req.body;

    const errors = []

    if (temperature !== null && temperature !== undefined) {
        if (typeof temperature !== 'number') {
            errors.push("Temperature must be a number");
        }
        if (temperature > 110) {
            errors.push("Do you want to make coffee or a magma beverage?");
        }
    }

    if (typeof water_grams !== 'number' || water_grams <= 0) {
        errors.push("Water grams must be a positive number greater than 0.");
    }

    if (taste_rating !== null && taste_rating !== undefined) {
        if (typeof taste_rating !== 'number') {
            errors.push("Taste rating must be a number.");
        }
        if (taste_rating < -5 || taste_rating > 5) {
            errors.push("Taste rating must be strictly between -5 and 5.");
        }
    }
    if (errors.length > 0) {
        return next(new ValidationError(errors[0]));
    }
    else {
        try {
            const result = await addNewBrewLog({
                created_by_user_id: userId,
                title,
                method_name,
                temperature,
                grind_size,
                dose,
                water_grams,
                taste_rating,
                testing_notes
            });
            res.status(201).json(result);
        } catch (err) {
            next(err);
        }
    }
};

const getAllBrewLogsController = async (req, res, next) => {
    const userId = req.user.id;

    try {
        const result = await getAllBrewinglogs({created_by_user_id: userId});
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const getBrewLogByIdController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await getBrewLogById({ id });
        res.status(200).json(result[0]);
    } catch (err) {
        next(err);
    }
};

const deleteBrewLogController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await deleteBrewLog({ id });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

export {
    createBrewLogController,
    getAllBrewLogsController,
    getBrewLogByIdController,
    deleteBrewLogController
};