import dotenv from 'dotenv';
import mysql from "mysql2";

import path from 'path';
import { fileURLToPath } from 'url';

// Resolves the absolute path to the directory so dotenv can locate the .env file reliably.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log(process.env.DB_HOST);

const config = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_USERNAME,
});

config.connect(function (err) {
    if (err) throw err;
    console.log(`Connected to DB: ${process.env.DB_HOST}, port ${process.env.DB_PORT}`);
});

export {config};