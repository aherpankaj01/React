import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const UpdateTable = () => {
  let { state } = useLocation(); // 👈 getting data
  let nav = useNavigate();

  let [name, setName] = useState(state.userName);
  let [mobile, setMobile] = useState(state.userMobile);

  let handleUpdateSubmit = () => {
    let updatedUser = {
      userName: name,
      userMobile: mobile,
    };

    axios
      .put(`http://localhost:3000/user/${state.id}`, updatedUser)
      .then(() => {
        alert("User updated");
        nav("/usertable");
      });
  };

  return (
    <>
      <h1>Update User</h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleUpdateSubmit}>Update</button>
    </>
  );
};

export default UpdateTable;
