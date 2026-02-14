export default function Contact() {
  return (
    <div className="container my-5">
      <div className="row shadow rounded overflow-hidden">

        {/* Contact Info */}
        <div className="col-md-5 bg-primary text-white p-5">
          <h3>Contact Healthcare Support</h3>
          <p className="mt-4">
            Have questions about appointment booking, patient records,
            or dashboard access? Our healthcare support team is here to assist you.
          </p>

          <p className="mt-4">🏥 City Health Center, Chennai, Tamil Nadu</p>
          <p>📧 support@patientdashboard.com</p>
          <p>📞 +91 98765 43210</p>
          <p>🕒 Mon - Sat: 9:00 AM - 6:00 PM</p>
        </div>

        {/* Contact Form */}
        <div className="col-md-7 p-5 bg-light">
          <h3 className="mb-4">Send Us a Message</h3>

          <form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="First Name"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Last Name"
                  required
                />
              </div>
            </div>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email Address"
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Subject (Appointment / Login Issue / General Query)"
              required
            />

            <textarea
              rows="4"
              className="form-control mb-3"
              placeholder="Describe your issue or question"
              required
            ></textarea>

            <button className="btn btn-primary w-100">
              Submit Request
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}