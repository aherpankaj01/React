import React, { useState } from 'react'

function ConditionalExample4() {
    let [name,setName]=useState("")
  let [mobile,setMobile]=useState("")
  let [place ,setPlace]=useState("")
  let [data,setData]=useState([])
  let [isLogin,setIsLogin]=useState(false)


  let makeChange =() => {
    setIsLogin(true)
    let newEntry= {name,mobile,place}
    setData((prev) => [...prev,newEntry])
  }

  let makeFalse =() => {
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
                
              </tr>
            </thead>
            <tbody>
              {
                data.map((item,index) => {
                  return(
                    <>
                    <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.mobile}</td>
                    <td>{item.place}</td>
                  </tr>
                    </>
                  )
                })
              }
            </tbody>
          </table>
         <br /> <br />
          <button onClick={makeFalse}>go back</button>
        </div>
      ):(
      <div>
        <label htmlFor=""> name: </label>
        <input type="text" placeholder='enter the name : '  onChange={(e) => {
          setName(e.target.value)
        }} />

        <br /> <br />
          <label htmlFor=""> mobile </label>
        <input type="text" placeholder='enter the mobile : '  onChange={(e) => {
          setMobile(e.target.value)
        }} />

        <br /> <br />
          <label htmlFor=""> place: </label>
        <input type="text" placeholder='enter the place : '  onChange={(e) => {
          setPlace(e.target.value)
        }} />
        
        <br /> <br />

          <button onClick={makeChange}>submit</button>
          

        <br /> <br />
      </div>
      )
    }
    </>
  )
}


export default ConditionalExample4
