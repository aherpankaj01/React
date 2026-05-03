import React, { useState } from "react";
import HOC from "./HOC";

const CRUD = (props) => {
  let [state, setState] = useState(false);
  let [name, setName] = useState("");
  let [mobile, setMobile] = useState("");
  let [editId, setEditid] = useState(null);
  return (
    <div>
      <label htmlFor="">Name:</label>
      <input
        type="text"
        value={name}
        placeholder="Enter the name"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <br /> <br />
      <label htmlFor="">Mobile:</label>
      <input
        type="tel"
        value={mobile}
        placeholder="Enter the Mobile Num:"
        onChange={(e) => {
          setMobile(e.target.value);
        }}
      />
      <br /> <br />
      {state ? (
        <button
          onClick={() => {
            props.handaleEdit(editId, name, mobile);
            setState(false);
            setName("");
            setMobile("");
          }}
        >
          Update
        </button>
      ) : (
        <button
          onClick={() => {
            props.handleSubmit(name, mobile);
            setName("");
            setMobile("");
          }}
        >
          Submit
        </button>
      )}
      <br /> <br />
      {props.data && props.data.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {props.data.map((ele, id) => {
              return (
                <tr key={ele.id}>
                  <td>{ele.id}</td>
                  <td>{ele.name}</td>
                  <td>{ele.mobile}</td>
                  <td>
                    <button
                      onClick={() => {
                        setName(ele.name);
                        setMobile(ele.mobile);
                        setState(true);
                        setEditid(ele.id);
                      }}
                    >
                      Update
                    </button>
                    <button
                      onClick={() => {
                        props.handleDelete(ele.id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <h1>No data Found</h1>
      )}
    </div>
  );
};

export default HOC(CRUD);
