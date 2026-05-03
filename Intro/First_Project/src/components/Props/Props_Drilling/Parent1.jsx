import React from 'react'
import { Child1 } from './Child1'

const Parent1 = () => {

  let data=50;
  return (
    <div>
        <h2>hello parent</h2>
      <Child1 data= {data}/>
    </div>
  )
}

export default Parent1
