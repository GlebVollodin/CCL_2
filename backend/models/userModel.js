import {config as db} from '../config/database.js';
import {
    AppError,
    NotFound
} from "../utils/fail.js";

/*
Methods:
    findUserByEmail,
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    updateAvatar,
    softDeleteUser,
    deleteUser

Brief description:
    Manages all database operations for user accounts.

Main purpose of model:
    Serves as the core data layer for the 'users' table.
    It handles the complete user lifecycle, including querying emails
    for authentication, secure credential storage retrieval,
    role management (admin/user), avatar path updates,
    and maintaining data integrity through boolean soft-deletes and permanent hard-deletes.
*/

const findUserByEmail = ({ email }) => new Promise((resolve, reject) => {
    const checkQuery = 'SELECT * FROM users WHERE email = ?';

    db.query(checkQuery, [email], (err, data) => {
        if (err) {
            reject(err);
        } else {
            resolve(data.length ? data[0] : null);
        }
    });
});


const addUser = ({ name, nick_name, email, password_hash, role='user', avatar }) => new Promise ((resolve, reject) => {

    const addQuery = 'INSERT INTO users (name, nick_name, email, password_hash, role, avatar) VALUES (?, ?, ?, ?, ?, ?)'
    const addValues = [name, nick_name, email, password_hash, role, avatar];

    db.query(addQuery, addValues, (err, res) => {
        if (err) {
            reject(err);
        }else {
            const selectQuery = 'SELECT * FROM users WHERE id=?';
            const selectValues = [res.insertId];

            db.query(selectQuery, selectValues, (err2, user) => {
                if (err2) {
                    reject(err2);
                } else {
                    resolve(user[0])
                }
            })
        }
    });
})

const getAllUsers = () => new Promise((resolve, reject) => {

    const selectQuery = 'select * from users';

    db.query(selectQuery, (err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("User not found!"))
        }
        else {
            resolve(res);
        }
    });
})

const getUserById = ({ id }) => new Promise((resolve, reject) => {
    const selectQuery = 'SELECT * FROM users where id = ?';

    db.query(selectQuery, [id],(err, res) => {
        if (err) {
            reject(err);
        }
        else if (res.length === 0) {
            reject(new NotFound("User not found!"));
        }
        else {
            resolve(res[0]);
        }
    });
});

const updateUser = ({ id, updateFields }) => new Promise((resolve, reject) => {
    const keys = Object.keys(updateFields);
    const setClause = keys.map(key => `${key} = ?`).join(',');

    const updateValues = [...Object.values(updateFields), id];

    console.log(id, updateValues)
    const updateQuery = `UPDATE users SET ${setClause} WHERE id = ?`;

    db.query(updateQuery, updateValues, (updateErr, res) => {
        if (updateErr) {
            reject(updateErr);
        } else if (res.affectedRows === 0) {
            reject(new NotFound("User not found!"))
        }
        else {
            const selectQuery = 'SELECT * FROM users WHERE id = ?';
            db.query(selectQuery, [id], (selectErr, res) => {
                if (selectErr) {
                    reject(selectErr);
                } else {
                    resolve(res[0]);
                }
            })
        }
    });
});

const updateAvatar = ({ id, avatarUrl }) => new Promise((resolve, reject) => {
    const updateQuery = "UPDATE users SET avatar = ? WHERE id = ? AND deleted = FALSE";
    // FIXED: The order must strictly match the '?' in the query (avatar first, id second)
    const values = [avatarUrl, id];

    db.query(updateQuery, values, (err, result) => {
        if (err) {
            return reject(err);
        }
        if (result.affectedRows === 0) {
            return reject(new NotFound("User not found"));
        }

        const selectQuery = "SELECT id, name, email, role, avatar, created_date FROM users WHERE id = ?";
        db.query(selectQuery, [id], (selectErr, users) => {
            if (selectErr) return reject(selectErr);
            resolve(users[0]);
        });
    });
});

const softDeleteUser = ({ id }) => new Promise((resolve, reject) => {
    const updateQuery = 'UPDATE users SET deleted=true where id = ?';

    db.query(updateQuery, [id], (deletedErr, res) => {
        if (deletedErr) {
            reject(deletedErr);
        } else if (res.affectedRows === 0) {
            reject(new NotFound("User not found!"))
        }
        else {
            resolve({message: "User successfully deleted!"});
        }
    })
})

const deleteUser = ({ id }) => new Promise((resolve, reject) => {
    const deleteQuery = 'DELETE FROM users WHERE id = ?';

    db.query(deleteQuery, [id], (deletedErr, resDelete) => {
        if (deletedErr) {
            reject(deletedErr);
        } else if (resDelete.affectedRows === 0) {
            reject(new NotFound("User not found!"))
        }
        else {
            resolve({message: "User successfully deleted forever!"});
        }
    })
})

export {
    findUserByEmail,
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    updateAvatar,
    softDeleteUser,
    deleteUser
};