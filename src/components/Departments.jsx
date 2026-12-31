function Departments() {
  const departments = [
    "IT",
    "Human Resources",
    "Finance",
    "Marketing",
    "Administration"
  ];

  return (
    <div>
      <h1>Departments</h1>
      <p>Office departments and their responsibilities.</p>

      <div className="cards">
        {departments.map((department) => (
          <div className="card" key={department}>
            <h3>{department}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;