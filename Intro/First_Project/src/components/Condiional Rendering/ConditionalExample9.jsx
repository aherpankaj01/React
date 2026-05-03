import React, { useState } from 'react'

function ConditionalExample9() {

    let [isChange,setIsChange] =useState(false)


    let change=() => {
        setIsChange(!isChange)
    }
  return (
    <>
    
        <label htmlFor=""> Home </label> <br />
        <label htmlFor=""> About</label> <br />

        <button onClick={change}>{
            isChange?("login"): ("logout")
}</button>
        
    

    </>
  )
}

export default ConditionalExample9
