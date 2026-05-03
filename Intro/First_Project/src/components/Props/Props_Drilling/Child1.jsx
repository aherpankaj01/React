import React from 'react'
import Child2 from './Child2'

export const Child1 = (props) => {
    
  return (
    <div>
        <h2>hello child1</h2>

        {
            props.data
        }
        <Child2 data1= {props.data}/>
    </div>

    
  )
}
