import {config as db} from '../config/database.js';
import {NotFound} from "../utils/fail.js";

/*
Methods:
    * addNewBrewLog,
    * getAllBrewinglogs,
    * getBrewLogById,
    * deleteBrewLog

Brief description:
    Manages database interactions for user brew logs.

Main purpose of model:
    Acts as the interface for the 'brew_log' table.
    It securely stores and retrieves users' individual
    coffee brewing experiences, persisting granular parameters like dose,
    grind size, temperature, water grams, testing notes, and taste ratings.
*/

const addNewBrewLog = ({
                           created_by_user_id,
                           title,
                           method_name,
                           temperature,
                           grind_size,
                           dose,
                           water_grams,
                           taste_rating,
                           testing_notes
                            }) => new Promise ((resolve, reject) => {
    const createQuery = 'INSERT INTO brew_log (created_by_user_id, title, method_name, temperature, grind_size, dose, water_grams, taste_rating, testing_notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    const values = [
        created_by_user_id,
        title,
        method_name,
        temperature,
        grind_size,
        dose,
        water_grams,
        taste_rating,
        testing_notes
    ];
    db.query(createQuery, values, (err, result) => {
        if (err) {
            if (err.errno === 1406) {
                reject(new AppError(400, 'Data too long!'));
            }
            return reject(err);
        }
        else {
            const selectQuery = 'SELECT * FROM brew_log WHERE id = ?';
            const id = [result.insertId];

            db.query(selectQuery, id, (err, brewLog) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(brewLog[0]);
                }
            })
        }
    });
});

const getAllBrewinglogs = ({ created_by_user_id }) => new Promise((resolve, reject) => {

    const selectQuery = 'select * from brew_log where created_by_user_id = ?';

    db.query(selectQuery, [created_by_user_id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("No Brew logs were found!"))
        }
        else {
            resolve(res);
        }
    });
});

const getBrewLogById = ({ id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM brew_log where id = ?';

    db.query(selectQuery, [id], (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("Brew log not found!"))
        }
        else {
            resolve(res);
        }
    });
});

const deleteBrewLog = ({ id }) => new Promise((resolve, reject) => {
    const deleteQuery = 'DELETE FROM brew_log WHERE id = ?';

    db.query(deleteQuery, [id], (deletedErr, resDelete) => {
        if (deletedErr) {
            reject(deletedErr);
        } else if (resDelete.affectedRows === 0) {
            reject(new NotFound("Brew log not found!"))
        }
        else {
            resolve({message: "Brew log deleted!"});
        }
    })
})

export {
    addNewBrewLog,
    getAllBrewinglogs,
    getBrewLogById,
    deleteBrewLog,
};