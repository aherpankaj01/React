import axios from "axios";
import React, { useEffect, useState } from "react";

const useFetch = (url) => {
  let [data, setData] = useState(null);

  useEffect(() => {
    axios(url)
      .then((res) => {
        setData(res);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return data;
};

export default useFetch;
