import dotenv from 'dotenv';
import express from 'express';
import {AppError} from './utils/fail.js';

// routers
import { indexRouter } from './routes/index.js';
import { userRouter } from './routes/users.js';
import { authRouter } from "./routes/auth.js";
import { coffeeRouter } from "./routes/coffee.js";
import { methodRouter } from './routes/methods.js'
import { brewLogRouter } from './routes/brewLog.js';

// db
// import {config} from './config/database.js'
dotenv.config();

const app = express();
const port = process.env.OWN_PORT;


app.use(express.json());
app.use('/api', indexRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/coffee', coffeeRouter);
app.use('/api/methods', methodRouter);
app.use('/api/brew-logs', brewLogRouter);

// Catch-all 404 handler for unknown routes
app.use ((req, res, next) => {
    next(new AppError(404, "Endpoint not found"));
});

app.use((err, req, res, next) => {
    if (!err.isOperational) {
        console.error(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON body" });
    }

    // if (err.code === "LIMIT_FILE_SIZE") {
    //     return res.status(400).json({ error: "Uploaded file is too large" });
    // }

    const statusCode = err.statusCode || 500;
    const message = err.isOperational ? err.message : "Internal server error";

    res.status(statusCode).json({ error: message });
});

app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}/api/`);
})