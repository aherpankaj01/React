import React, { useState } from "react";

const useCounter = (intialValue = 0) => {
  let [count, setCount] = useState(intialValue);

  let incremnt = () => {
    setCount(count + 1);
  };

  let decrement = () => {
    setCount(count - 1);
  };

  let reset = () => {
    setCount(0);
  };

  return { count, incremnt, decrement, reset };
};

export default useCounter;
