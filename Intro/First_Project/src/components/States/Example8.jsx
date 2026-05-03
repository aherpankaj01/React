import React, { useState } from 'react'

let Example8 = () => {
    let[name, setName]= useState("")
    let [mono, setMono]= useState(0)




  return (
    <>
    
    <h1>form fill</h1>
    <label htmlFor="">Name</label>
    <input type="text" name="" id=""  onChange={(e) => {
          setName(e.target.value)
    }}/>

    <label htmlFor="">MoNo</label>
    <input type="number" name="" id="" onChange={(e) => {
        setMono(e.target.value);
    }} />

    <h1>Name :{name}</h1>
    <h1>Mobile :{mono}</h1>
    </>
  )
}

export default Example8