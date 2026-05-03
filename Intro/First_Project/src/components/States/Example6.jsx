import React, { useState } from 'react'

let Example6=() => {

    let [data, setData]= useState ([
        {
            id:28,
            title:"swiden"
        },
         {
            id:29,
            title:"poland"
        },
         {
            id:28,
            title:"USA"
        },
    ])

    console.log(data)
  return (
    <>
    {
       data.map((ele) => {
        return (
        <> 
        {ele.id} {ele.title} <br />
        </>
        )
       })
    }
    </>
  )
}

export default Example6