import React from "react";
import HOC from "./HOC";

const Home = (props) => {
  console.log(props);
  return (
    <div>
      <h1>Home component</h1>
    </div>
  );
};

export default HOC(Home);
