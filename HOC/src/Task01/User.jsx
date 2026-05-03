import React from "react";
import HOC from "./HOC";

const User = (props) => {
  console.log(props);
  return (
    <div>
      <h1>User Componnetn</h1>
    </div>
  );
};

export default HOC(User);
