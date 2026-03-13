import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import ApplicantNavBar from "./exam/ApplicantNavBar";
import ApplicantHome from "./exam/ApplicantHome";
import ApplicantRegistration from "./exam/ApplicantRegistration";
import ApplicantUsers from "./exam/ApplicantUsers";
import ApplicantApiDemo from "./exam/ApplicantApiDemo";

function App() {

  const [users, setUsers] = useState([]);

  return (
    <BrowserRouter>

      <ApplicantNavBar />

      <Routes>

        <Route path="/" element={<ApplicantHome />} />

        <Route 
          path="/register" 
          element={<ApplicantRegistration users={users} setUsers={setUsers} />} 
        />

        <Route 
          path="/users" 
          element={<ApplicantUsers users={users} />} 
        />

        <Route 
          path="/api" 
          element={<ApplicantApiDemo />} 
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;