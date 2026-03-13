import { useState, useEffect } from "react";
import axios from "axios";

function ApplicantApiDemo(){

  const [data,setData] = useState([]);

  useEffect(()=>{

    axios.get("https://dummy-json.mock.beeceptor.com/companies")
    .then((res)=>{
      setData(res.data);
    });

  },[]);

  return(

    <div className="api">

      <h2>Company List</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Country</th>
            <th>CEO</th>
          </tr>
        </thead>

        <tbody>

          {data.map((item)=>(
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.country}</td>
              <td>{item.ceoName}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ApplicantApiDemo;