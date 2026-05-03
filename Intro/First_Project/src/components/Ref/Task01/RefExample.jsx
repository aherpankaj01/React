import React, { useRef } from 'react'

const RefExample = () => {


    let h1Ref= useRef();

    let handaleClick= () => {
        console.log(h1Ref)
        h1Ref.current.style.color= "red"
    }
  return (
    <>
    



    <h1  ref={h1Ref}> useReff Introduction.....</h1>
    <button onClick={() => {
        handaleClick()
    }}>Click me</button>

    </>
  )
}

export default RefExample
