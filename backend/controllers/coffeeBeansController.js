import {
    addNewBeansPackage,
    getAllBeansPacckages,
    getBeansPackageById,
    deleteBeansPackage
} from '../models/coffeeBeansModel.js';
import { AppError } from "../utils/fail.js";

const createCoffeeBeansController = async (req, res, next) => {
    const {
        created_by_user_id,
        beans_name,
        origin,
        altitude,
        roast,
        characteristics,
        description,
        image
    } = req.body;

    try {
        const result = await addNewBeansPackage({
            created_by_user_id,
            beans_name,
            origin,
            altitude,
            roast,
            characteristics,
            description,
            image
        });
        res.status(201).json(result);
    } catch (err) {
        next(err);
    }
};

const getAllCoffeeBeansController = async (req, res, next) => {
    try {
        const result = await getAllBeansPacckages();
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const getCoffeeBeansByIdController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await getBeansPackageById({ id });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const deleteCoffeeBeansController = async (req, res, next) => {
    const id = req.params.id;

    try {
        const result = await deleteBeansPackage({ id });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

export {
    createCoffeeBeansController,
    getAllCoffeeBeansController,
    getCoffeeBeansByIdController,
    deleteCoffeeBeansController
};
