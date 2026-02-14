export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <h1 className="display-3 fw-bold">
            Patient Dashboard & Appointments System
          </h1>
          <p className="lead mt-3">
            Transforming Healthcare Management with Smart Digital Solutions
          </p>
          <p className="mt-3">
            Book appointments online, manage patient records securely,
            and streamline hospital operations through a centralized dashboard.
          </p>
          <div className="mt-4">
            <button className="btn btn-light btn-lg me-3">
              🗓️ Book Appointment
            </button>
            <button className="btn btn-outline-light btn-lg">
              📊 Explore Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Core Features</h2>
          <p className="text-muted">
            Designed to simplify hospital and patient management.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4>🗓️ Online Appointment Booking</h4>
              <p>
                Schedule appointments easily without waiting in long queues.
              </p>
              <ul>
                <li>Instant booking confirmation</li>
                <li>Date & time selection</li>
                <li>Appointment status tracking</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4>👤 Patient Dashboard</h4>
              <p>
                Manage personal details and appointment history in one place.
              </p>
              <ul>
                <li>Profile management</li>
                <li>View past appointments</li>
                <li>Real-time notifications</li>
              </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4>🔐 Secure Admin Panel</h4>
              <p>
                Administrators can monitor and manage hospital operations efficiently.
              </p>
              <ul>
                <li>Manage patients</li>
                <li>Approve/Reject appointments</li>
                <li>Secure authentication system</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE OUR SYSTEM */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="fw-bold">Why Choose Our System?</h2>
              <p className="mt-3">
                Traditional hospital management systems can be slow and
                inefficient. Our digital platform reduces paperwork,
                improves scheduling accuracy, and enhances patient care.
              </p>
              <p>
                By automating appointment handling and patient tracking,
                healthcare providers can focus more on delivering quality treatment.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <div className="p-4 bg-primary text-white rounded shadow">
                <h3>🏥 300+ Registered Patients</h3>
                <h3>📅 800+ Appointments Managed</h3>
                <h3>👨‍⚕️ 20+ Healthcare Staff</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}