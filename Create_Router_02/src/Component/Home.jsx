import React from 'react'
import { useNavigate , Link, Outlet} from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1>Home page.....</h1>
      <Link to="about">About us</Link>
      <br />
      <Link to="contact">Contact us</Link>

      <Outlet/>
    </div>
  )
}

export default Home
