import React from "react";

const Child = (props) => {
  console.log("child compnent" + props);
  return (
    <div>
      <h1>Child compoiinent</h1>
    </div>
  );
};

export default React.memo(Child);
