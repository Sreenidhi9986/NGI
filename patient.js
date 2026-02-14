import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        trim: true,
        minlength: 7
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },

    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 8
    },
});

const Patient = mongoose.model("Patient", patientSchema);

export default Patient;