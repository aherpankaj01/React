import React, { useState } from 'react'

function ConditionExample1() {

    let [state,setState]=useState(false)

    let changeText= ()=> {
        setState(true)
    }

 
    if (state) {
        return (
            <>
            <h1>bye user</h1>
            </>
        )
        
    } else {
        return (
            <>
            <h1>hello user</h1>
            <button onClick={setState}>change state</button>
            </>
        )
        
    }
}

export default ConditionExample1
