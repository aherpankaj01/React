import React, { useState } from 'react'

function ConditionalExample5() {
  let [name, setName] = useState("")
  let [mobile, setMobile] = useState("")
  let [place, setPlace] = useState("")
  let [data, setData] = useState([])
  let [isLogin, setIsLogin] = useState(false)

  let [editIndex, setEditIndex] = useState(null) 

  let makeChange = () => {
    if (editIndex !== null) {
      let updatedData = [...data]
      updatedData[editIndex] = { name, mobile, place }
      setData(updatedData)
      setEditIndex(null)
    } else {
      // ➕ ADD
      let newEntry = { name, mobile, place }
      setData((prev) => [...prev, newEntry])
    }

    setName("")
    setMobile("")
    setPlace("")
    setIsLogin(true)
  }


  let editUser = (index) => {
    let selected = data[index]
    setName(selected.name)
    setMobile(selected.mobile)
    setPlace(selected.place)
    setEditIndex(index)
    setIsLogin(false) 
  }


  let deleteUser = (index) => {
    let filtered = data.filter((_, i) => i !== index)
    setData(filtered)
  }

  let makeFalse = () => {
    setIsLogin(false)
  }

  return (
    <>
      {
        isLogin ? (
          <div>
            <table border={2}>
              <thead>
                <tr>
                  <th>name</th>
                  <th>mobile</th>
                  <th>place</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  data.map((item, index) => (
                    <tr key={index}>
                      <td>{item.name}</td>
                      <td>{item.mobile}</td>
                      <td>{item.place}</td>
                      <td>
                        <button onClick={() => editUser(index)}>edit</button>
                        <button onClick={() => deleteUser(index)}>delete</button>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>

            <br /><br />
            <button onClick={makeFalse}>go back</button>
          </div>
        ) : (
          <div>
            <label> name: </label>
            <input
              type="text"
              value={name}
              placeholder='enter the name'
              onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <label> mobile: </label>
            <input
              type="text"
              value={mobile}
              placeholder='enter the mobile'
              onChange={(e) => setMobile(e.target.value)}
            />

            <br /><br />

            <label> place: </label>
            <input
              type="text"
              value={place}
              placeholder='enter the place'
              onChange={(e) => setPlace(e.target.value)}
            />

            <br /><br />

            <button onClick={makeChange}>
              {editIndex !== null ? "Update" : "Submit"}
            </button>
          </div>
        )
      }
    </>
  )
}

export default ConditionalExample5