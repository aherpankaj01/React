import React, { useState } from 'react'

function Example5() {
    let [name, setName]= useState("hello")

    let change= ()=> {
        setName(name + " "+ "pankaj")
    }
  return (
    <>
    {name}
     <br />
    <button onClick={change}>change</button>
    </>
  )
}

export default Example5