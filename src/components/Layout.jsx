import { Link, Outlet } from "react-router-dom";
function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Office</h2>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/attendance">Attendance</Link>
          <Link to="/settings">Settings</Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h3>Office Management</h3>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;