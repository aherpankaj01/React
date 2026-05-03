import React, { useState } from 'react'

function Example11() {

    let [api,setApi]=useState([])

    let fetching=async() => {
   try { let response= await fetch("https://dummyjson.com/products")

      let data= await response.json()
      setApi(data.products)
  
    
   } catch (error) {
    console.log(error)
   }

    }
  return (
    <>

     <center>
      <button onClick={fetching}>Fetch</button>
                <table border={2} >

                  <thead>
                    <tr>
                      <th>id</th>
                      <th>title</th>
                      <th>price</th>
                      <th>rating</th>
                       <th>img</th>
                    </tr>
                  </thead>
                {
                    api.map((ele) => {
                        return (
                            <tr>
                                <td>{ele.id}</td>
                                <td>{ele.title}</td>
                                <td>{ele.price}</td>
                                <td>{ele.rating}</td>
                                <td>
                                    <img src={ele.thumbnail} width="50" />
                                </td>
                            </tr>
                        )
                    })
                }
            </table>
            </center>
    
    </>
  )
}

export default Example11