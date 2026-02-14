export default function Dashboard() {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">
        Patient Management Dashboard
      </h2>

      <div className="row g-4 text-center">

        <div className="col-md-3">
          <div className="card bg-primary text-white p-3 shadow">
            <h5>Total Patients</h5>
            <h2>200</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-success text-white p-3 shadow">
            <h5>Total Appointments</h5>
            <h2>500</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-warning text-dark p-3 shadow">
            <h5>Pending Appointments</h5>
            <h2>45</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-info text-white p-3 shadow">
            <h5>Approved Appointments</h5>
            <h2>420</h2>
          </div>
        </div>

      </div>

      {/* Additional Section */}
      <div className="row g-4 text-center mt-4">

        <div className="col-md-6">
          <div className="card bg-danger text-white p-3 shadow">
            <h5>Cancelled Appointments</h5>
            <h2>35</h2>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card bg-dark text-white p-3 shadow">
            <h5>Today's Appointments</h5>
            <h2>18</h2>
          </div>
        </div>

      </div>
    </div>
  );
}