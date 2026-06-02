import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {

  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {

    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
  <div className="container">
    <h1>Users List</h1>

    {listOfUser.map((user) => (
      <div className="card" key={user.id}>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    ))}
  </div>
);
}

export default UserList;