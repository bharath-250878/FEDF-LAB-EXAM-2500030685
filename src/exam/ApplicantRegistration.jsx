import { useState } from "react";

function ApplicantRegister({ users, setUsers }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");

  const addUser = (e) => {
    e.preventDefault();

    const newUser = { name, email, phone, city, password };

    setUsers([...users, newUser]);

    alert("User Added");
  };

  return (
    <div>
      <h2>Applicant Registration</h2>

      <form onSubmit={addUser}>

        <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} />
        <br/><br/>

        <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
        <br/><br/>

        <input type="text" placeholder="Phone" onChange={(e)=>setPhone(e.target.value)} />
        <br/><br/>

        <input type="text" placeholder="City" onChange={(e)=>setCity(e.target.value)} />
        <br/><br/>

        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
        <br/><br/>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default ApplicantRegister;