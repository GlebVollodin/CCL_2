import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";

const addBrewingMethod = ({
                              created_by_user_id,
                              method_name,
                              brewing_type,
                              temperature,
                              grind_size,
                              dose,
                              watter_grams,
                              description,
                              ritual_steps,
                              image
                          }) => new Promise ((resolve, reject) => {
    const createQuery = 'INSERT INTO methods (created_by_user_id, method_name, brewing_type, temperature, grind_size, dose, watter_grams, description, ritual_steps, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    const values = [
        created_by_user_id,
        method_name,
        brewing_type,
        temperature,
        grind_size,
        dose,
        watter_grams,
        description,
        ritual_steps,
        image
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
                    resolve(method);
                }
            })

        }
    } )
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

const getMethodById = ({ id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM methods where id = ?';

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

const deleteMethod = ({ id }) => new Promise((resolve, reject) => {
    const deleteQuery = 'DELETE FROM methods WHERE id = ?';

    db.query(deleteQuery, [id], (deletedErr, resDelete) => {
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