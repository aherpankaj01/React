import React, { useContext } from "react";
import Home, { userContext } from "./Home";

const Use = () => {
  let data = useContext(userContext);
  console.log(data);
  return <div>

  </div>;
};

export default Use;

