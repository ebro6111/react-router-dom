function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to your office management system.</p>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <h1>50</h1>
        </div>
        <div className="card">
          <h3>Departments</h3>
          <h1>5</h1>
        </div>
        <div className="card">
          <h3>On Leave</h3>
          <h1>7</h1>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;