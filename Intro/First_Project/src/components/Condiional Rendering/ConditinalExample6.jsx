import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

function ConditionalExample6() {

  let [name, setName] = useState("")
  let [mobile, setMobile] = useState("")
  let [gender, setGender] = useState("")
  let [user, setUser] = useState([])

  let handleSubmit = () => {
    let newUser = {
      id: uuidv4(),
      userName: name,
      userMobile: mobile,
      userGender: gender
    }

    setUser((prev) => [...prev, newUser])

    setName("")
    setMobile("")
    setGender("")
  }

  return (
    <>
      <form>
        <label> Name: </label>
        <input
          type="text"
          placeholder="please enter the name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <label> Mobile: </label>
        <input
          type="text"
          placeholder="please enter mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <br /><br />

        <label> Gender: </label>
        <input
          type="radio"
          value="male"
          checked={gender === "male"}
          name="gender"
          onChange={(e) => setGender(e.target.value)}
        /> Male

        <input
          type="radio"
          value="female"
          checked={gender === "female"}
          name="gender"
          onChange={(e) => setGender(e.target.value)}
        /> Female

        <br /><br />

        <button onClick={(e) => {
          e.preventDefault();
          handleSubmit();
        }}>
          Submit
        </button>
      </form>

      {
        user.length > 0 ? (
          <table border="1" style={{ borderCollapse: "collapse", width: "100%", textAlign: "center" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Gender</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {
                user.map((ele, index) => (
                  <tr key={index}>
                    <td>{ele.id.slice(0, 5)}</td>
                    <td>{ele.userName}</td>
                    <td>{ele.userMobile}</td>
                    <td>{ele.userGender}</td>
                    <td>
                        <button >edit</button>
                        <button>delete</button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        ) : (
          <h1>No data found</h1>
        )
      }
    </>
  )
}

export default ConditionalExample6