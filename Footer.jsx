export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* System Info */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">🏥 Patient Dashboard System</h5>
            <p>
              A smart healthcare management platform designed to streamline
              patient records, appointment scheduling, and hospital
              administration efficiently and securely.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>Home</li>
              <li>Dashboard</li>
              <li>About</li>
              <li>Contact</li>
              <li>Admin Login</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p>📍 City Health Center, Chennai, Tamil Nadu</p>
            <p>📧 support@patientdashboard.com</p>
            <p>📞 +91 98765 43210</p>
            <p>🕒 Mon - Sat: 9:00 AM - 6:00 PM</p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 Patient Dashboard & Appointments System. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}