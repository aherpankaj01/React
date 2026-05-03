import React from "react";
import Child from "./Child";
import { useState } from "react";
import { useMemo } from "react";
import { useCallback } from "react";

const Parent = () => {
  let [count, setCount] = useState(0);
  let [name, setName] = useState("hiiii");

  // let calculation = useMemo(() => {
  //   console.log("calculation....");
  //   return count * 100;
  // }, [count]);

  let calculation = useMemo(() => {
    console.log("calculation....");
    return count * 100;
  }, [count]);

  // let handaleSubmit= useCallback(() => {
  //   console.log("child calling")
  // }, [count])

  return (
    <div>
      <h1>Parent component</h1>
      <h1>calculation:{calculation()}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click
      </button>

      <h1>{name}</h1>
      <button
        onClick={() => {
          setName("hello");
        }}
      >
        Change
      </button>
      {/* <Child data={handaleSubmit} /> */}
    </div>
  );
};

export default Parent;
