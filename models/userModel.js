import {config as db} from '../config/database.js';


const addUser = (user) => new Promise ((resolve, reject) => {
    // const {username, email, password} = user
    const query = 'SELECT * FROM users'

    db.query(query, (err, res) => {
        if (err) {
            console.log(err)
            reject(err);
        }else {
            resolve(res);
        }
    });
})

export {addUser};