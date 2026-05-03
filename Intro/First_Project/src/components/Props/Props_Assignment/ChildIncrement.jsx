import React from 'react'

let ChildIncrement = (props) => {

    let handaleIncre= () => {
        props.setValue(props.value+1)
    }
  return (
    <div>
      <button onClick={handaleIncre}>Increment</button>
    </div>
  )
}

export default ChildIncrement
