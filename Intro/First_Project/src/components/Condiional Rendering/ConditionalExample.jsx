import React, { useState } from 'react'

function ConditionalExample() {

    let [change,setIsChange]= useState(true)

    let changeTo =() => {
        setIsChange(!change)

    }
  return (
    <>

    <button onClick={changeTo}> 
        {
            change ? (
                <div style={{height:"500px", width: "500px" , border: "2px solid", borderRadius: "0px"}}></div>
            ): (<div style={{height:"500px", width: "500px" , border: "2px solid", borderRadius: "100%"}}></div>)}</button>

    </>
  )
}

export default ConditionalExample
