import React from 'react'
import Child3 from './Child3'

const Child2 = (props) => {
  return (
    <div>
        <h2>hello Child2</h2>
      {
        props.data1
      }
      <Child3 data2={props.data1}/>
    </div>
  )
}

export default Child2
