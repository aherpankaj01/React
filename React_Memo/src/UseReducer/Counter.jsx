import React from "react";
import { useReducer } from "react";

let Inital = 1;

let reducer = (state, action) => {
  switch (action) {
    case "Increement":
      return state + 1;

    case "Decrement":
      return state - 1;

    case "Reset":
      return 0;

    default:
      return -1;
  }
};

const Counter = () => {
  let [state, dispatch] = useReducer(reducer, Inital);
  return (
    <div>
      <h2>{state}</h2>
      <button
        onClick={() => {
          dispatch("Increement");
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch("Decrement");
        }}
      >
        Decrement
      </button>
      <button
        onClick={() => {
          dispatch("Reset");
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default Counter;
