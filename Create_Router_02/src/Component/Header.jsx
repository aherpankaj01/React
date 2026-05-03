import React from 'react'
import { Outlet, useNavigate, Link } from 'react-router-dom'

const Header = () => {
  return (
    <div style={{height:"150px", width:"100%", border:"2px solid black"}}>
        <h1>Header</h1>
        <Link to="profile">Profile</Link>
         <br />
        <Link to="login">Login</Link>
        <br />
        <Link to="cart">Cart</Link>
        <br /> <br />

        <Outlet/>
      
    </div>
  )
}

export default Header
