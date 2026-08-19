import {
    addNewBeansPackage,
    getAllBeansPacckages,
    getAllBeansPacckagesByUserId,
    getBeansPackageById,
    deleteBeansPackage
} from '../models/coffeeBeansModel.js';
import { AppError } from "../utils/fail.js";

/*
Methods:
    * createCoffeeBeansController,
    * getAllCoffeeBeansController,
    * getAllBeansByUserIdController,
    * getCoffeeBeansByIdController,
    * deleteCoffeeBeansController
Brief description:
    Handles incoming requests for managing coffee bean packages, routing validated data to the models for the creation, retrieval, and deletion of coffee bean records.

TODO: Implement full validation for all possible input arguments and edge cases to return specific client errors (e.g., 400 Bad Request) instead of generic 500 Internal Server Errors.
*/

const createCoffeeBeansController = async (req, res, next) => {
    const userId = req.user.id;

    const {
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
            created_by_user_id: userId,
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

const getAllBeansByUserIdController = async (req, res, next) => {
    const userId = req.user.id

    try {
        const result = await getAllBeansPacckagesByUserId({created_by_user_id: userId});

        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}

const getCoffeeBeansByIdController = async (req, res, next) => {
    const userId = req.user.id
    const id = req.params.id;

    try {
        const result = await getBeansPackageById({ id, created_by_user_id: userId });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

const deleteCoffeeBeansController = async (req, res, next) => {
    const id = req.params.id;
    const userId = req.user.id

    try {
        const result = await deleteBeansPackage({ id,  created_by_user_id: userId });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

export {
    createCoffeeBeansController,
    getAllCoffeeBeansController,
    getAllBeansByUserIdController,
    getCoffeeBeansByIdController,
    deleteCoffeeBeansController
};