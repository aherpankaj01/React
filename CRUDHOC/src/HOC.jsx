import axios from "axios";
import React, { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const HOC = (WrappedComponent) => {
  return function Opertaions() {
    let [data, setData] = useState([]);

    useEffect(() => {
      let res = axios
        .get("http://localhost:3000/users")
        .then((ans) => {
          setData(ans.data);
        })
        .catch(() => {
          alert("error occur");
        });
    }, []);

    const handleSubmit = async (name, mobile) => {
      const userobj = {
        id: uuidv4(),
        name,
        mobile,
      };

      try {
        await axios.post("http://localhost:3000/users", userobj);
        setData((prev) => [...prev, userobj]);
      } catch {
        alert("something is wrong");
      }
    };

    const handleDelete = async (id) => {
      try {
        await axios.delete(`http://localhost:3000/users/${id}`);
        const updatedData = data.filter((ele) => ele.id !== id);
        setData(updatedData);
      } catch {
        alert("delete failed");
      }
    };

    const handaleEdit = async (id, name, mobile) => {
      const updateUser = { id, name, mobile };

      try {
        await axios.put(`http://localhost:3000/users/${id}`, updateUser);

        const updateData = data.map((ele) =>
          ele.id === id ? updateUser : ele,
        );

        setData(updateData);
      } catch {
        alert("update failed");
      }
    };

    return (
      <WrappedComponent
        data={data}
        handleSubmit={handleSubmit}
        handleDelete={handleDelete}
        handaleEdit={handaleEdit}
      />
    );
  };
};

export default HOC;
