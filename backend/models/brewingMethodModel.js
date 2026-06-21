import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";

const addBrewingMethod = ({
                              created_by_user_id,
                              method_name,
                              brewing_type,
                              temperature,
                              grind_size,
                              dose,
                              water_grams,
                              description,
                              ritual_steps,
                              image
                          }) => new Promise((resolve, reject) => {

    const calculatedRatio = parseFloat((water_grams / dose).toFixed(1));

    const brew_ratio = `1:${calculatedRatio}`;

    const createQuery = 'INSERT INTO methods (created_by_user_id, method_name, brewing_type, temperature, grind_size, dose, water_grams, description, ritual_steps, image, brew_ratio) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';

    const values = [
        created_by_user_id,
        method_name,
        brewing_type,
        temperature,
        grind_size,
        dose,
        water_grams,
        description,
        JSON.stringify(ritual_steps),
        image,
        brew_ratio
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

const getAllMethods = () => new Promise((resolve, reject) => {

    const selectQuery = 'select * from methods';

    db.query(selectQuery, (err, res) => {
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

const getMethodById = ({ id, created_by_user_id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM methods where id = ? AND created_by_user_id = ?';

    db.query(selectQuery, [id, created_by_user_id], (err, res) => {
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