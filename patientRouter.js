import express from "express";
import { registerPatient, loginPatient } from "../controllers/patientControllers.js";

const patientRouter = express.Router();

patientRouter.post("/register", registerPatient);
patientRouter.post("/login", loginPatient);

export default patientRouter;