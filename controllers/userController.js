import {addUser} from '../models/userModel.js';

export const addUserController = async (req, res) => {
    try{
        const result = await addUser(req.body)
        res.status(200).json(result)
    } catch (err) {
        console.log(err)
        res.status(500).json({error: err.message})
    }
}