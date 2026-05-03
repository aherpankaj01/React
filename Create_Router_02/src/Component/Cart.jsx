import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Cart = () => {
  return (
    <div>
      <h1>Cart Component</h1>
      <Link to="payment"> Payment </Link>
      <Outlet/>
    </div>
  )
}

export default Cart
