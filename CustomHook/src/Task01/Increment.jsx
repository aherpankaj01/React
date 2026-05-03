import React from "react";
import useCounter from "./useCounter";

const Increment = () => {
  let { count, incremnt, decrement, reset } = useCounter(500);
  return (
    <div>
      <h1>{count}</h1>

      <button
        onClick={() => {
          incremnt();
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          decrement();
        }}
      >
        Decrement
      </button>
      <button
        onClick={() => {
          reset();
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default Increment;
