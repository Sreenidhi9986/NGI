import Patient from "../models/patient.js";

// ---------------- REGISTER PATIENT ----------------
export const registerPatient = async (req, res) => {
    try {
        const newPatient = await Patient.create(req.body);

        res.status(201).json({
            message: "Patient registered successfully",
            data: newPatient
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
};


// ---------------- LOGIN PATIENT ----------------
export const loginPatient = async (req, res) => {
    try {
        const { email, password } = req.body;

        const patient = await Patient.findOne({ email });

        if (!patient) {
            return res.status(404).json({ error: "Patient not found" });
        }

        if (patient.password !== password) {
            return res.status(401).json({ error: "Invalid password" });
        }

        res.status(200).json({
            message: "Login successful",
            data: patient
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
};