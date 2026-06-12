import {
  Outlet,
  NavLink,
  useNavigate,
} from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLogin");

    navigate("/login");
  };

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Dashboard</h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="dashboard-menu">

        <NavLink to="profile">
          Profile
        </NavLink>

        <NavLink to="my-trips">
          My Trips
        </NavLink>

      </div>

      <Outlet />

    </div>
  );
}

export default Dashboard;