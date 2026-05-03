import React, { useReducer, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const initialValue = {
  users: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "Add":
      return {
        users: [...state.users, action.payload],
      };

    case "Update":
      return {
        users: state.users.map((ele) =>
          ele.id === action.payload.id ? action.payload : ele,
        ),
      };

    case "Delete":
      return {
        users: state.users.filter((ele) => ele.id !== action.payload),
      };

    default:
      return state;
  }
};

const ReducerCrud = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [editId, setEditid] = useState("");
  const [btn, setBtn] = useState(true);

  const [state, dispatch] = useReducer(reducer, initialValue);

  const handleSubmit = () => {
    const user = {
      id: uuidv4(),
      name,
      mobile,
    };

    dispatch({ type: "Add", payload: user });

    setName("");
    setMobile("");
  };

  const handleUpdate = () => {
    const updatedUser = {
      id: editId,
      name,
      mobile,
    };

    dispatch({ type: "Update", payload: updatedUser });

    setName("");
    setMobile("");
    setEditid("");
    setBtn(true);
  };

  return (
    <div>
      <label>Name:</label>
      <input
        type="text"
        value={name}
        placeholder="enter name"
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <label>Mobile:</label>
      <input
        type="text"
        value={mobile}
        placeholder="enter number"
        onChange={(e) => setMobile(e.target.value)}
      />

      <br />
      <br />

      {btn ? (
        <button onClick={handleSubmit}>Submit</button>
      ) : (
        <button onClick={handleUpdate}>Update</button>
      )}

      {state.users.length > 0 ? (
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.users.map((ele) => (
              <tr key={ele.id}>
                <td>{ele.id}</td>
                <td>{ele.name}</td>
                <td>{ele.mobile}</td>
                <td>
                  <button
                    onClick={() => {
                      setBtn(false); // switch to update
                      setName(ele.name);
                      setMobile(ele.mobile);
                      setEditid(ele.id);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      dispatch({ type: "Delete", payload: ele.id })
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <h1>No data found</h1>
      )}
    </div>
  );
};

export default ReducerCrud;
