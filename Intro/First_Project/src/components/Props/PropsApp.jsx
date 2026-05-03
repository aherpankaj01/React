import React from 'react'
import Parent from './Parent'
import Parent1 from './Props_Drilling/Parent1'
import ParentIncrement from './Props_Assignment/ParentIncrement'

function PropsApp() {

  return (
    <>
    <Parent1/>
    {/* <Parent/> */}
    {/* <ParentIncrement /> */}
    </>
  )
}

export default PropsApp
