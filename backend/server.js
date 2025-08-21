import express from "express";
import cors from "cors";
import registerRouter from './routes/registerRoute.js';
import path from "path";
import mongoose from "mongoose";
import dotenv  from "dotenv";

dotenv.config()

const app = express();
app.use(cors()); // allow requests from React frontend
app.use(express.json()); // for JSON data



app.use("/uploads", express.static(path.join(process.cwd(), "../images")));

app.use("/api", registerRouter);

const port = process.env.PORT

mongoose.connect(process.env.MONG_URI).then(() => {
    app.listen(port, () => {
    console.log("server runing " + port )
})

})




// import express from 'express'
// import dotenv from 'dotenv'
// import registerRoute from './routes/registerRoute.js'
// import mongoose from 'mongoose'



// dotenv.config()

// const app = express();


// app.use(express.json())

// app.use('/api', registerRoute)

// const port = process.env.PORT

// mongoose.connect(process.env.MONG_URI).then(() => {
//     app.listen(port, () => {
//     console.log("server runing " + port )
// })

// })

