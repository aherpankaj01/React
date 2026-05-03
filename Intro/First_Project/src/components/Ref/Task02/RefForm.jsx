import React, { useRef } from 'react'

const RefForm = () => {

    let nameRef= useRef();
    let mobileRef= useRef();

    let handaleSubmit= () => {
        console.log(nameRef.current.value)
        console.log(mobileRef.current.value)

    }
  return (
    <>
   

    <h1>Ref form....</h1>

    <label htmlFor=""> name: </label>
    <input type="text" placeholder='please enter your name: '  ref={nameRef} />
    <br /> <br />
    <label htmlFor=""> mobile: </label>
    <input type="text" placeholder='please enetr your mobiule number: ' ref={mobileRef} />
    <br /> <br />
    <button onClick={() => {
        handaleSubmit();
    }}>Submit</button>
    
    </>
  )
}

export default RefForm
