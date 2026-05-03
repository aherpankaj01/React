import React from 'react'
import Home from './Componentes/Home'
import Cart from './Componentes/Cart'
import Payment from './Componentes/Payment'
import{BrowserRouter, Route, Routes} from "react-router-dom"
import Header from '../../ReactCSS/src/Component/Header'

let App = () => {
  return (
    <>
   <BrowserRouter>
   <Header/>
   <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/cart/:id' element={<Cart/>}/>
    <Route path='/payment' element={<Payment/>}/>
   </Routes>
   </BrowserRouter>
   
    
    </>
  )
}

export default App
