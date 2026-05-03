import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './Component/Header'
import Home from './Component/Home'
import ContactUs from './Component/ContactUs'
import About from './Component/About'
import Login from './Component/Login'
import Profile from './Component/Profile'
import Cart from './Component/Cart'
import Payment from './Component/Payment'

const App = () => {
    let router= createBrowserRouter([
        {
            path:"/",
            element:<Header/>,
            children:[
                {
                    path:"login",
                    element:<Login/>
                },
                {
                    path:"profile",
                    element:<Profile/>
                },
                {
                    path:"cart",
                    element:<Cart/>,
                    children:[
                        {
                            path:"payment",
                            element:<Payment/>
                        }
                    ]

                },
                {
                    path:"/",
                    element:<Home/>,
                    children:[
                        {
                            path:"contact",
                            element:<ContactUs/>
                        }, 
                        {
                            path:"about",
                            element:<About/>
                        }
                    ]
                }
            ]
        } ,
        {
            path:"*",
            element:<h1>URL Issue</h1>

        }
    ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
