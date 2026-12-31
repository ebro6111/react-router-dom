import { useState } from "react";

function Attendance() {
  const [records, setRecords] = useState([
    { name: "Abebe Kebede", status: "Present" },
    { name: "Sara Alemu", status: "Present" },
    { name: "Dawit Bekele", status: "Present" },
    { name: "Martha Tadesse", status: "Present" }
  ]);

 function changeStatus(name) {
    setRecords(
      records.map((record) =>
        record.name === name
          ? { ...record, status: record.status === "Present" ? "Absent" : "Present" }
          : record
      )
    );
  }
   return (
    <div>
      <h1>Attendance</h1>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.name}>
              <td>{record.name}</td>
              <td>{record.status}</td>
              <td>
                <button onClick={() => changeStatus(record.name)}>Change</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;