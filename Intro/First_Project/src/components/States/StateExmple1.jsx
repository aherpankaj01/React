import React, { useState } from 'react'

function StateExmple1() {

let [state, setState]= useState("hello")
  

let changeState= ()=> {
   setState("hello react")


}
  return (
    <>
    <h1>StateExmple1</h1>
    <h1>{state}</h1>
    <button onClick={changeState}>change</button>

    </>
  )
}

export default StateExmple1