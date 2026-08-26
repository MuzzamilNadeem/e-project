import mongoose from 'mongoose'

const authSchema = new mongoose.Schema({
    auth_name : {
        type : String,
        required : true
    },

    auth_email : {
        type : String,
        required : true
    },

    auth_password : {
        type : String,
        required : true
    },

    auth_role : {
        type : String,
        required : true
    },

    auth_company : {
        type : String,
        default : ""
    },

    auth_phone : {
        type : String,
        default : ""
    },

    auth_description : {
        type : String,
        default : ""
    },

    auth_logo : {
        type : String,
        default : ""
    },

    resetToken : {
        type : String
    },

    resetTokenExpiry : {
        type : Date
    }
}, { timestamps: true });

const Auth = mongoose.model("Auth", authSchema);

export default Auth;
