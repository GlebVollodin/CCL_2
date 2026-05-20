import dotenv from 'dotenv';
import mysql from "mysql2";

import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// This points to the .env in the SAME folder (config/)
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log(process.env.DB_HOST);


const config = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.HOST_PORT,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_USERNAME,
});

config.connect(function (err) {
    if (err) throw err;
    console.log(`Connected to DB: ${process.env.DB_HOST}, port ${process.env.HOST_PORT}`);
});

// async function checkConnection() {
//     try {
//         console.log(process.env.DB_HOST);
//         const connection = await mysql.createConnection({
//             host: process.env.DB_HOST,
//             port: process.env.HOST_PORT || 3306,
//             user: process.env.DB_USERNAME, // MySQL uses 'user', not 'username'
//             password: process.env.DB_PASSWORD,
//             database: process.env.DB_USERNAME
//         });
//
//         console.log("✅ Successfully connected to the database!");
//
//         // Optional: run a simple query to be 100% sure
//         const [rows] = await connection.execute('SELECT 1 + 1 AS result');
//         console.log("Database response test:", rows[0].result); // Should be 2
//
//         await connection.end();
//     } catch (err) {
//         console.error("❌ Database connection failed!");
//         console.error("Error details:", err);
//     }
// }
//
// checkConnection();

export {config};