import React, { useState } from 'react'

let Example4= () => {

    let [obj, Setobj]=useState({
        carname:"bmw",
        color:"red",
        price:123456789
    });

    console.log(obj)
  return (
    <>
     <table border={5}>

        <th>Details</th>
        <tr >
            <td colSpan={1}>{obj.carname}</td>
            <td colSpan={1}>{obj.color}</td>
            <td>{obj.price}</td>
        </tr>

     </table>
    </>
  )
}

export default Example4