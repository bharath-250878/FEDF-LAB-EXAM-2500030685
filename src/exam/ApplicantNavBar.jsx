import { Link } from "react-router-dom";

function ApplicantNavBar(){

  return(
    <div>

      <h2>Admin Dashboard</h2>

      <Link to="/">Home</Link> |
      <Link to="/register">Register</Link>  |
      <Link to="/users">View Users</Link> |
      <Link to="/api">API Demo</Link>

      <hr/>

    </div>
  );
}

export default ApplicantNavBar;