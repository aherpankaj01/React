import React, { useState } from 'react'

function ConditionExample2() {
    const [name, setName] = useState("")
    const [message, setMessage] = useState("")

    const makeChange = () => {
        if (name !== "") {
            setMessage(`Welcome ${name}`)
        } else {
            setMessage("Please enter name")
        }
    }

    return (
        <>
            <h1>Please login</h1>

            <label>Name</label>
            <input
                type="text"
                placeholder="Enter the name"
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <button onClick={makeChange}>Submit</button>

            <h2>{message}</h2>
        </>
    )
}

export default ConditionExample2