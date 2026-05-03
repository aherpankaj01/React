import React from "react";
import { useState } from "react";

const Hoc = (WrappedComponent) => {
  return function actions() {
    let [count, setCount] = useState(0);

    let Increment = () => {
      setCount(count + 1);
    };

    let Decrement = () => {
      setCount(count - 1);
    };

    return (
      <WrappedComponent
        count={count}
        Increment={Increment}
        Decrement={Decrement}
      />
    );
  };
};

export default Hoc;
