import React from "react";
import Hoc from "./Hoc";

const Decremnet = (props) => {
  return (
    <div>
      <h1>{props.count}</h1>
      <button
        onClick={() => {
          props.Decrement();
        }}
      >
        Decrement
      </button>
    </div>
  );
};

export default Hoc(Decremnet);
