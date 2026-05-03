import React, { useState } from 'react'
import ChildIncrement from './ChildIncrement'

const ParentIncrement = () => {

    let [value,setValue]=useState(0)
  return (
    <>
    <h1>{value}</h1>

    <ChildIncrement value={value} setValue={setValue}/>
    </>
  )
}

export default ParentIncrement
