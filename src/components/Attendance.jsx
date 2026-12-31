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
}