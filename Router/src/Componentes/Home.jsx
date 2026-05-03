import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
    let nav= useNavigate()
    let x=100;
  return (
    <>
    <h1>Home</h1>
    <button onClick={() => {
        nav(`/cart/${x}`)
    }}>Cart</button>
    </>
  )
}

export default Home
