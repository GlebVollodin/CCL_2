import dotenv from 'dotenv';
import express from 'express';
import fileUpload from 'express-fileupload';
import { fileURLToPath } from 'url';
import cors from 'cors';
import { AppError } from './utils/fail.js';
import path from "path";

// routers
import { indexRouter } from './routes/index.js';
import { userRouter } from './routes/users.js';
import { authRouter } from "./routes/auth.js";
import { coffeeRouter } from "./routes/coffee.js";
import { methodRouter } from './routes/methods.js'
import { brewLogRouter } from './routes/brewLog.js';

// Loads environment variables from the .env file into process.env
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.OWN_PORT;

app.use(cors({origins: [
        'http://localhost:8080',
        'https://cc252001-11322.node.ustp.cloud',
        'https://cc252001-11322.node.fhstp.cc'
    ]}));
app.use(express.json());

app.use(fileUpload());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(express.static(path.join(__dirname, 'dist')));

app.use('/api', indexRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/coffee', coffeeRouter);
app.use('/api/methods', methodRouter);
app.use('/api/brew-logs', brewLogRouter);

// Catch-all route: all reqs, which arent  API-req, direct to React
app.get('/*splat', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Catch-all 404 handler for unknown routes
app.use ((req, res, next) => {
    next(new AppError(404, "Endpoint not found"));
});


// Global Error Handling Middleware.
app.use((err, req, res, next) => {
    if (!err.isOperational) {
        console.error(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON body" });
    }

    const statusCode = err.statusCode || 500;
    const message = err.isOperational ? err.message : "Internal server error";

    res.status(statusCode).json({ error: message });
});

app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}/api/`);
})