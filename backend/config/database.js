import dotenv from 'dotenv';
import mysql from "mysql2";

import path from 'path';
import { fileURLToPath } from 'url';

// Resolves the absolute path to the directory so dotenv can locate the .env file reliably.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

console.log(process.env.DB_HOST);

const config = mysql.createPool({
    // db params of access
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_USERNAME,

    // Keep-alive connection and idle handeling
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,

    //Timeoutes
    connectTimeout: 10000,
    idleTimeout: 60000,
});

export { config };