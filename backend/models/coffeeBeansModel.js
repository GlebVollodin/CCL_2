import {config as db} from '../config/database.js';
import {AppError, NotFound} from "../utils/fail.js";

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
        characteristics,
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
                    resolve(coffeeBeans);
                }
            })
        }
    } )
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
})

const getBeansPackageById = ({ id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM coffee where id = ?';

    db.query(selectQuery, [id], (err, res) => {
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

const deleteBeansPackage = ({ id }) => new Promise((resolve, reject) => {
    const deleteQuery = 'DELETE FROM coffee WHERE id = ?';

    db.query(deleteQuery, [id], (deletedErr, resDelete) => {
        if (deletedErr) {
            reject(deletedErr);
        } else if (resDelete.affectedRows === 0) {
            reject(new NotFound("Method not found!"))
        }
        else {
            resolve({message: "Package of Coffee successfully deleted!"});
        }
    })
})

export {
    addNewBeansPackage,
    getAllBeansPacckages,
    getBeansPackageById,
    deleteBeansPackage,
};