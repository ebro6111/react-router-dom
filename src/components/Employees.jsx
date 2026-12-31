function Employees() {
  const employees = [
    { id: 1, name: "Abebe Kebede", department: "IT", position: "Developer" },
    { id: 2, name: "Sara Alemu", department: "Human Resources", position: "HR Manager" },
    { id: 3, name: "Dawit Bekele", department: "Finance", position: "Accountant" },
    { id: 4, name: "Martha Tadesse", department: "Marketing", position: "Marketer" }
  ];

  return (
   <div>
      <h1>Employees</h1>
      <p>Manage your office employees.</p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Position</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.department}</td>
              <td>{employee.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;