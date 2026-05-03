import React, { useState } from 'react'

let Example7=() => {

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
            id:30,
            title:"USA"
        },
    ])

    console.log(data)
  return (
    <>
    <table border={1}>
        <th> details</th>
        {
       data.map((ele) => {
        return (
        <> 
        <tr>
            <th>
            </th>
        <th>
            <td>{ele.title}</td>
        </th>
        </tr>
        </>
        )
       })
    }

    </table>
    </>
  )
}

export default Example7