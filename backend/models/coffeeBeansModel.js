import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";

/*
Methods:
    * addNewBeansPackage,
    * getAllBeansPacckages,
    * getAllBeansPacckagesByUserId,
    * getBeansPackageById,
    * deleteBeansPackage

Brief description:
    Executes database queries related to coffee bean packages.

Main purpose of model:
    Interfaces with the 'coffee' table to handle the persistence of coffee bean inventory.
    It allows the application to track and retrieve bean origins,
    roasts, altitudes, specific flavor characteristics (stored as JSON), and images.
*/

const addNewBeansPackage = ({
                                created_by_user_id,
                                beans_name,
                                origin,
                                altitude,
                                roast,
                                characteristics,
                                description,
                                image
                          }) => new Promise ((resolve, reject) => {

    const createQuery = 'INSERT INTO coffee (created_by_user_id, beans_name, origin, altitude, roast, characteristics, description, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    const values = [
        created_by_user_id,
        beans_name,
        origin,
        altitude,
        roast,
        JSON.stringify(characteristics),
        description,
        image
    ];
    db.query(createQuery, values, (err, result) => {
        if (err) {
            reject(err);
        } else {
            const selectQuery = 'SELECT * FROM coffee where id = ?';
            const id = [result.insertId]

            db.query(selectQuery, id, (err, coffeeBeans) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(coffeeBeans[0]);
                }
            })
        }
    });
});

const getAllBeansPacckages = () => new Promise((resolve, reject) => {

    const selectQuery = 'select * from coffee';

    db.query(selectQuery, (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("No Packages of Coffee Beans were found!"))
        }
        else {
            resolve(res);
        }
    });
});

const getAllBeansPacckagesByUserId = ({ created_by_user_id }) => new Promise((resolve, reject) => {

    const selectQuery = 'select * from coffee where created_by_user_id = ? OR is_default=TRUE ORDER BY is_default DESC, beans_name ASC';

    db.query(selectQuery, [created_by_user_id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("No Packages of Coffee Beans were found!"))
        }
        else {
            resolve(res);
        }
    });
});

const getBeansPackageById = ({ id, created_by_user_id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM coffee where id = ? AND created_by_user_id = ?';

    db.query(selectQuery, [id, created_by_user_id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("Package of Coffee Beans not found!"))
        }
        else {
            resolve(res);
        }
    });
});

const deleteBeansPackage = ({ id, created_by_user_id }) => new Promise((resolve, reject) => {
    const deleteQuery = 'DELETE FROM coffee WHERE id = ? AND created_by_user_id= ? AND is_default=FALSE';
    const values = [id, created_by_user_id];

    db.query(deleteQuery, values, (deletedErr, resDelete) => {
        if (deletedErr) {
            reject(deletedErr);
        } else if (resDelete.affectedRows === 0) {
            reject(new NotFound("Coffee not found!"))
        }
        else {
            resolve({message: "Package of Coffee successfully deleted!"});
        }
    });
});

export {
    addNewBeansPackage,
    getAllBeansPacckages,
    getAllBeansPacckagesByUserId,
    getBeansPackageById,
    deleteBeansPackage,
};