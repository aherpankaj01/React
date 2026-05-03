import React, { useContext } from "react";
import { userContext } from "./UserContext";

const User = () => {
  let data = useContext(userContext);
  console.log(data);
  return (
    <div>
      <h1>Hello user</h1>
    </div>
  );
};

export default User;
