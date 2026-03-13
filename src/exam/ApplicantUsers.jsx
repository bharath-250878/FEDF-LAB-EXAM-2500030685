function ApplicantUsers({ users }) {

  return (
    <div className="users">

      <h2>Registered Applicants</h2>

      <table>

        
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
          </tr>
    

        <tbody>

          {users.map((user, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.city}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ApplicantUsers;