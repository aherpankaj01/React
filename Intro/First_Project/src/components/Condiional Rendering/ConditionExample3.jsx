import React, { use, useState } from 'react'

function ConditionExample3() {

    let [isLogin,setIsLogin]=useState(false)
    let [name, setNmae]=useState(null)
  return (
    <div>
      {isLogin ? (
        <div>
            <h1 style={{color:"red"}}>welcome user {name}</h1>
            <button onClick={() => {
                setIsLogin(false)
            }}>go back</button>
        </div>
      ):(
        <div>
            <input type="text" name="" id="" placeholder='enter the name' onChange={((e)=> {
                setNmae(e.target.value)
            })}/>

            <br /> 
            <br />
            <button onClick={() => {
                setIsLogin(true)
            }}>submit</button>
        </div>
      )}
    </div>
  )
}

export default ConditionExample3
