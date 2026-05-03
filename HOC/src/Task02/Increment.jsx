import React from "react";
import Hoc from "./Hoc";

const Increment = (prpos) => {
  return (
    <div>
      <h1>{prpos.count}</h1>
      <button
        onClick={() => {
          prpos.Increment();
        }}
      >
        Increment
      </button>
    </div>
  );
};

export default Hoc(Increment);
