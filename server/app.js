import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import product from './routes/procuctRoutes.js'
import user from './routes/userRoutes.js'
import errorHandleMidlleware from "./middleware/error.js";




const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());



app.use('/api/v1', product);
app.use('/auth', user);

app.use(errorHandleMidlleware);


export default app;