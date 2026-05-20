import dotenv from 'dotenv';
import express from 'express';
// routers
import { router as indexRouter } from './routes/index.js';
// import {auth} from './routes/auth.js';
import {user} from './routes/user.js';
// import {posts} from './routes/posts.js'
// import {methods} from './routes/methods.js'
// import {forums} from './routes/forums.js'
// db
// import {config} from './config/database.js'
dotenv.config();

const app = express();
const port = process.env.OWN_PORT;
// console.log(process.env.DB_HOST);

app.use('/', indexRouter);
app.use('/auth', indexRouter);
app.use('/users', user);
app.use('/posts', indexRouter);
app.use('/methods', indexRouter);
app.use('/forums', indexRouter);


app.listen(port, () => {
    console.log(`Listening on port http://localhost:${port}`);
})