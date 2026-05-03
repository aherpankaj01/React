import React from "react";

const HOC = (WrappedComponent) => {
  return function Engance() {
    let count = 100;

    return <WrappedComponent data={count} />;
  };
};

export default HOC;
