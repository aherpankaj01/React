import axios from "axios";
import React, { useEffect, useState } from "react";

const AxiosMethods = () => {
  let [name, setName] = useState("");
  let [mobile, setMobile] = useState("");
  let [data, userData] = useState([]);
  let [isUpdate, setIsUpdate] = useState(true);
  let [editId, setEditId] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/Users")
      .then((res) => {
        userData(res.data);
      })
      .catch(() => {
        alert("problem occur..");
      });
  }, []);

  let handaleSubmit = () => {
    let userObj = {
      userName: name,
      userMobile: mobile,
    };

    axios
      .post("http://localhost:3000/Users", userObj)
      .then((res) => {
        alert("user is created");
        userData([...data, res.data]);
      })
      .catch(() => {
        alert("pproblem occur");
      });
  };

  let handalUpdate = (user) => {
    setName(user.userName);
    setMobile(user.userMobile);
    setEditId(user.id);
    setIsUpdate(false); // switch to update mode
  };

  let handaleDelete = (id) => {
    axios.delete(`http://localhost:3000/Users/${id}`).then(() => {
      axios.get("http://localhost:3000/Users").then((res) => {
        userData(res.data);
      });
    });
  };

  return (
    <div>
      <form action="" style={{ border: "1" }}>
        <label htmlFor="">Name:</label>
        <input
          type="text"
          placeholder="please enter yor name: "
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <br /> <br />
        <label htmlFor="">Mobile:</label>
        <input
          type="text"
          placeholder="please enter your mobile number:"
          value={mobile}
          onChange={(e) => {
            setMobile(e.target.value);
          }}
        />
        <br /> <br />
        <button
          onClick={(e) => {
            e.preventDefault();
            handaleSubmit();
          }}
        >
          Submit
        </button>
        {data.length > 0 ? (
          <table border="1">
            <thead>
              <tr>
                <th>Name</th>
                <th>mobile</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((ele) => {
                return (
                  <>
                    <tr key={ele.id}>
                      <td>{ele.userName}</td>
                      <td>{ele.userMobile}</td>
                      <td>
                        <button
                          onClick={() => {
                            handalUpdate(ele);
                          }}
                        >
                          Update
                        </button>
                        <button
                          onClick={() => {
                            handaleDelete(ele.id);
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        ) : (
          <h1>no data found</h1>
        )}
      </form>
    </div>
  );
};

export default AxiosMethods;
