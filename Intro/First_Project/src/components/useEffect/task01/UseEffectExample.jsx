import React, { useState, useEffect } from 'react'

const UseEffectExample = () => {

    let [product ,setProduct] = useState([])
    let [api, setApi]= useState(true)
    
        useEffect(() => {
            if(api) {
                fetch("https://dummyjson.com/products").then((res) => {
            return res.json()
        }).then((res) => {
            console.log(res)
    
            setProduct(res.products)
            setApi(false)
        })}
        }, [api])

  return (
    <div>

        
        <button onClick={() => {
            setApi(true)

        }}>another call</button>
        </div>
  )
}

export default UseEffectExample