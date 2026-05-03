import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {

    const [data, setData]= useState(["html","css","javascript"])
    const [mobile,setMobile]=useState({
      brand:"apple",
      ram:"8 gb",
      launch:2025
    })

  return (
   <>
   <h1>
    parent
   </h1>
   {/* <Child  skills= {data}/> */}
   {/* <Child product={{mobile, data}} /> */}
   {/* <Child product={{mobile,data}}> */}
   <Child data= {mobile}/>
   </>
  )
}

export default Parent
