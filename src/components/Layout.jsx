import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <header className="app-header">
        <h1>Blood and Organ Donor Management System</h1>
        <nav className="nav-menu">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/donors" className="nav-link">
            Donors
          </NavLink>
          <NavLink to="/coordinators" className="nav-link">
            Coordinators
          </NavLink>
          <NavLink to="/donation-types" className="nav-link">
            Donation types
          </NavLink>
          <NavLink to="/collection-sites" className="nav-link">
            Collection sites
          </NavLink>
          <NavLink to="/donations" className="nav-link">
            Donations
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
