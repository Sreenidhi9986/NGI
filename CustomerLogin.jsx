import { useState, useEffect } from "react";
import axios from "axios";

function PatientDashboard() {

  const [patient, setPatient] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    doctorName: "",
    date: "",
    time: ""
  });

  // Fetch patient details
  useEffect(() => {
    axios.get("http://localhost:5000/patient/details")
      .then(res => setPatient(res.data))
      .catch(err => console.log(err));
  }, []);

  // Fetch appointments
  useEffect(() => {
    axios.get("http://localhost:5000/appointments")
      .then(res => setAppointments(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/appointments/book", form);
      alert("Appointment Booked ✅");
    } catch (error) {
      alert(error.response?.data?.error);
    }
  };

  return (
    <div className="container mt-5 col-md-8">
      <div className="card p-4 shadow">

        <h4 className="text-center mb-3">
          🏥 Patient Dashboard
        </h4>

        {/* Patient Details */}
        <div className="mb-4">
          <h5>Patient Details</h5>
          <p><strong>Name:</strong> {patient.name}</p>
          <p><strong>Email:</strong> {patient.email}</p>
        </div>

        {/* Book Appointment Form */}
        <h5>Book Appointment</h5>
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            type="text"
            name="doctorName"
            placeholder="Doctor Name"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="date"
            name="date"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="time"
            name="time"
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary w-100">
            Book Appointment
          </button>
        </form>

        {/* Appointment List */}
        <div className="mt-4">
          <h5>My Appointments</h5>
          <ul className="list-group">
            {appointments.map((appt) => (
              <li key={appt._id} className="list-group-item">
                Dr. {appt.doctorName} | {appt.date} | {appt.time}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default PatientDashboard;
