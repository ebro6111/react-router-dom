import { useState } from "react";

function Attendance() {
  const [records, setRecords] = useState([
    { name: "Abebe Kebede", status: "Present" },
    { name: "Sara Alemu", status: "Present" },
    { name: "Dawit Bekele", status: "Present" },
    { name: "Martha Tadesse", status: "Present" }
  ]);
}