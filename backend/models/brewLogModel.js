import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";
import e from "express";

const addNewBrewLog = ({
                           created_by_user_id,
                           method_id,
                           coffee_id,
                           title,
                           temperature,
                           grind_size,
                           dose,
                           watter_grams,
                           taste_rating
                            }) => new Promise ((resolve, reject) => {
    const createQuery = 'INSERT INTO brew_log (created_by_user_id, beans_name, origin, altitude, roast, characteristics, description, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    const values = [
        created_by_user_id,
        method_id,
        coffee_id,
        title,
        temperature,
        grind_size,
        dose,
        watter_grams,
        taste_rating
    ];
    db.query(createQuery, values, (err, result) => {
        if (err) {
            reject(err);
        } else {
            const selectQuery = 'SELECT * FROM brew_log WHERE id = ?';
            const id = [result.insertId];

            db.query(selectQuery, id, (err, brewLog) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(brewLog);
                }
            })
        }
    });
});

const getAllBrewinglogs = () => new Promise((resolve, reject) => {

    const selectQuery = 'select * from brew_log';

    db.query(selectQuery, (err, res) => {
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
            resolve({message: "Package of Coffee successfully deleted!"});
        }
    })
})

export {
    addNewBrewLog,
    getAllBrewinglogs,
    getBrewLogById,
    deleteBrewLog,
};