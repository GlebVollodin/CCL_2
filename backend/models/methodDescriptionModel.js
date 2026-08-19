import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";

/*
Methods:
    * addDescriptionMethod,
    * getAllDescriptionMethods,
    * getDescriptionMethodById

Brief description:
    Connects to the database to manage detailed brewing method recipes.

Main purpose of model:
    Interfaces with the 'methods_description' table, frequently utilizing SQL JOINs with the 'methods' table.
    It is responsible for storing and retrieving precise, step-by-step recipe parameters,
    dynamically calculated brew ratios, ritual steps (stored as JSON),
    and specific hardware measurements for a given brewing method.
*/

const addDescriptionMethod = ({
                              created_by_user_id,
                              method_id,
                              temperature,
                              grind_size,
                              dose,
                              water_grams,
                              params_description,
                              ritual_steps,
                              image
                          }) => new Promise((resolve, reject) => {

    const calculatedRatio = parseFloat((water_grams / dose).toFixed(1));

    const brew_ratio = `1:${calculatedRatio}`;

    const createQuery = 'INSERT INTO methods_description (created_by_user_id, method_id, temperature, grind_size, dose, water_grams, brew_ratio, params_description, ritual_steps, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';

    const values = [
        created_by_user_id,
        method_id,
        temperature,
        grind_size,
        dose,
        water_grams,
        brew_ratio,
        params_description,
        ritual_steps,
        image
    ];

    db.query(createQuery, values, (err, result) => {
        if (err) {
            reject(err);
        } else {
            const selectQuery = 'SELECT * FROM methods_description WHERE id = ?';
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

const getAllDescriptionMethods = () => new Promise((resolve, reject) => {

    const selectQuery = 'SELECT m.id AS method_id, m.brewing_type, m.method_name, m.method_description, md.brew_ratio, md.image, md.id AS recipe_id, md.grind_size, md.temperature, md.dose, md.water_grams, md.params_description, md.ritual_steps FROM methods m LEFT JOIN methods_description md ON m.id = md.method_id';
    db.query(selectQuery, (err, res) => {
        console.log(res)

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

const getDescriptionMethodById = ({ id, created_by_user_id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT m.id AS method_id, m.brewing_type, m.method_name, m.method_description, md.brew_ratio, md.image, md.id AS recipe_id, md.grind_size, md.temperature, md.dose, md.water_grams, md.params_description, md.ritual_steps FROM methods m LEFT JOIN methods_description md ON m.id = md.method_id where m.id = ? and (m.is_default = true or m.created_by_user_id = ?)';

    db.query(selectQuery, [id, created_by_user_id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("Method not found!"))
        }
        else {
            resolve(res[0]);
        }
    });
});

// const deleteMethod = ({ id, created_by_user_id }) => new Promise((resolve, reject) => {
//     const deleteQuery = 'DELETE FROM methods WHERE id = ? and created_by_user_id = ? AND is_default = FALSE';
//
//     db.query(deleteQuery, [id, created_by_user_id], (deletedErr, resDelete) => {
//         if (deletedErr) {
//             reject(deletedErr);
//         } else if (resDelete.affectedRows === 0) {
//             reject(new NotFound("Method not found!"))
//         }
//         else {
//             resolve({message: "Method successfully deleted!"});
//         }
//     })
// })

export {
    addDescriptionMethod,
    getAllDescriptionMethods,
    getDescriptionMethodById
};