import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";

/*
Methods:
    * addBrewingMethod,
    * getAllMethods,
    * getMethodById,
    * deleteMethod

Brief description:
    Handles database transactions for basic brewing methods.

Main purpose of model:
    Serves as the data access layer for the 'methods' table.
    It manages the creation, retrieval (filtering by user-specific or system default methods),
    and deletion of fundamental brewing techniques (e.g., filter, pressure, cold brew).
*/

const addBrewingMethod = ({
                              created_by_user_id,
                              method_name,
                              brewing_type,
                              method_description,
                              method_characteristics
                          }) => new Promise((resolve, reject) => {

    const createQuery = 'INSERT INTO methods (created_by_user_id, method_name, brewing_type, method_description, method_characteristics) VALUES (?, ?, ?, ?, ?)';
    const values = [
        created_by_user_id,
        method_name,
        brewing_type,
        method_description,
        method_characteristics
    ];

    db.query(createQuery, values, (err, result) => {
        if (err) {
            reject(err);
        } else {
            const selectQuery = 'SELECT * FROM methods WHERE id = ?';
            const id = [result.insertId];

            db.query(selectQuery, id, (err, method) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(method[0]);
                }
            });
        }
    });
});

const getAllMethods = ({ created_by_user_id }) => new Promise((resolve, reject) => {

    const selectQuery = 'select * from methods where is_default = true or created_by_user_id = ?';

    db.query(selectQuery, [created_by_user_id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("No methods were found!"))
        }
        else {
            resolve(res);
        }
    });
})

const getMethodById = ({ id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM methods where id = ?'

    db.query(selectQuery, [id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("Method not found!"))
        }
        else {
            resolve(res);
        }
    });
});

const deleteMethod = ({ id, created_by_user_id }) => new Promise((resolve, reject) => {
    const deleteQuery = 'DELETE FROM methods WHERE id = ? and created_by_user_id = ? AND is_default = FALSE';

    db.query(deleteQuery, [id, created_by_user_id], (deletedErr, resDelete) => {
        if (deletedErr) {
            reject(deletedErr);
        } else if (resDelete.affectedRows === 0) {
            reject(new NotFound("Method not found!"))
        }
        else {
            resolve({message: "Method successfully deleted!"});
        }
    })
})

export {
    addBrewingMethod,
    getAllMethods,
    getMethodById,
    deleteMethod,
};