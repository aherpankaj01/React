import React, { useEffect, useState } from 'react'

const UseEffectExample2 = () => {

    let [name, setName]= useState("hello ")
    let [count, setCouht]= useState(0)

    useEffect(()=> {
        console.log(name)
    }, [name])

    useEffect(()=> {
        console.log(count)
    },[count])
  return (
    <div>

       <h1> {name}{count}</h1>
       <button onClick={() => {
        setCouht(count+1)

       }}>HndaleCount</button>
       <button onClick={() => {
        setName("hiiiiiiiii.....")
       }}>Handalename</button>


    </div>
  )
}

export default UseEffectExample2