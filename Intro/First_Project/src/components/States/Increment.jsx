import React, { useState } from 'react'

function Increment() {


    let [count, setCount]=useState(0)


    let increment=()=> {
        setCount(count+10)
        setCount((pre)=>pre+20)
        setCount((pre)=>pre+30)

    }
    let decrement=()=> {
        setCount(count-10)
        setCount((pre)=>pre-20)
        setCount((pre)=>pre-30)
    }
    let reset=()=> {
        setCount(0)
    }
  return (
    <>
    <h1>increment and decrement </h1>
    <h1>{count} </h1>
    <button onClick={increment}>Increment</button>
    <button onClick={decrement}>Decrement</button>
    <button onClick={reset}>Reset</button>

    </>
  )
}

export default Increment