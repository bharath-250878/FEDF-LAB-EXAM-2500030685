function ApplicantHome(){

  return(
    <div className="home">

      <h2>Welcome to Admin Dashboard</h2>

      <p>
        This dashboard allows the administrator to manage applicant data,
        register new users, view registered applicants, and access company
        information through the API section.
      </p>

      <img src="image.png" alt="Admin" className="home-img" />

      <div className="home-info">

        <div className="info-card">
          <h3>Register Applicants</h3>
          <p>Add new applicants using the registration form.</p>
        </div>

        <div className="info-card">
          <h3>View Applicants</h3>
          <p>See the list of all registered applicants.</p>
        </div>

        <div className="info-card">
          <h3>Company API</h3>
          <p>Fetch company information using API integration.</p>
        </div>

      </div>

    </div>
  );
}

export default ApplicantHome;