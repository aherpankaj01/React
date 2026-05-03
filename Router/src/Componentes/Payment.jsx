import React from 'react'
import { useNavigate } from 'react-router-dom'

const Payment = () => {
    let nav= useNavigate();
  return (
    
    <>
    <h1>Payment</h1>
    <button onClick={()=> [
        nav("/")
    ]}>Home</button>
    </>
  )
}

export default Payment
