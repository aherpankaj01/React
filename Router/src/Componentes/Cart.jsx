import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Cart() {
    let nav= useNavigate();
    let x= useParams();
    console.log(x.id)
  return (
    <>
    <h1>Cart</h1>
    <button onClick={()=> {
        nav("/payment")
    }}>Payment</button>
    </>
  )
}

export default Cart