import {BrowserRouter, Routes, Route} from "react-router-dom";
import layout from "./components/Layout.jsx";
import Dashboard from "components/Dashboard.jsx";
import settings from "components/Settings.jsx";
import departments from "components/Departments.jsx";
import employees from "components/Employees.jsx";
import attendance from "components/Attendance.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="employees" element={<Employees />} />
          <Route path="departments" element={<Departments />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;