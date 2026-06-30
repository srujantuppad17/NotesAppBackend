import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import noteRoute from "./Routes/note.route.js";
import cors from "cors"



dotenv.config();
const port=process.env.PORT ||4000;
const app=express();



//dats base connection code
try{

    mongoose.connect(process.env.MONGO_URI);
    console.log("mongodb connected successfully");

}
catch(error){
    console.log("The error is",error);
}


//middleware

app.use(express.json());
app.use(cors());
app.use("/api/v1/notes",noteRoute);

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})