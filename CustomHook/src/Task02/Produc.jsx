import React from "react";
import useFetch from "./useFetch";

const Produc = () => {
  let data = useFetch("https://dummyjson.com/products");
  console.log(data);
  return <div></div>;
};

export default Produc;
