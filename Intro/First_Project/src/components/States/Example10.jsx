import React, { useState } from 'react'

let Example10 = () => {
  let [name, setName] = useState("")
  let [mono, setMono] = useState("")
  let [place, setPlace] = useState("")
  let [data, setData] = useState([]) 

  let savAsObj = () => {
  const newEntry = { name, mono, place }

  setData((prev) => [...prev, newEntry]) 

  console.log(newEntry)
};

  return (
    <>
      <h1>form fill</h1>

      <label>Name</label>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <label>MoNo</label>
      <input
        type="number"
        onChange={(e) => setMono(e.target.value)}
      />

      <br /><br />

      <label>Place</label>
      <input
        type="text"
        onChange={(e) => setPlace(e.target.value)}
      />

      <br /><br />

      <button onClick={savAsObj}>Submit</button>

      <br /><br />

      
      {data.length > 0 && (
        <table border={3}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Place</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.mono}</td>
                <td>{item.place}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

export default Example10