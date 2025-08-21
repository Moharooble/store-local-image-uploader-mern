import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
    name : {
        type : String,
        // required
    },
    imgUrl : {
        type: String,

    }
},{timestamps: true})

const Register = mongoose.model("Register", registerSchema)

export default Register
