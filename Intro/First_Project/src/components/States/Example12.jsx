import React, { useState } from 'react'

function Example12() {

    let [name,setName]=useState("")
    let[mobile,setMobile]= useState("")
    let[place,setPlace] =useState("")
    let [data,setData]= useState([])



    let retriveData= () => {
        
        let newEntry ={name,mobile,place}
        setData((prev) => [...prev, newEntry]) 

    }
  return (
    <>
    
    <label htmlFor="">Name: </label>
    <input type="text" placeholder='enter the name' onChange={(e)=> 
        setName(e.target.value)
    } />
    <br />
    <br />
    
    <label htmlFor="">Mobile: </label>
    <input type="text" placeholder='enter mobile number' onChange={(e)=>
        setMobile(e.target.value)
    } />
    <br />
    <br />
   
    <label htmlFor="">place </label>
     <input type="text" placeholder='enter the place'  onChange={(e)=>
        setPlace(e.target.value)
     }/>

    <br /> <br />
     <button  onClick={retriveData}>Submit</button>

    <br /> <br />

     <table border={2}>
        <thead>
            <tr>
                <th>Name</th>
                <th>mobile</th>
                <th>place</th>
            </tr>
        </thead>
        <tbody>
            {
                data.map((item, index) => {
                return (
                  <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.mobile}</td>
                  <td>{item.place}</td>
                  </tr>
                     )
                        })
                

                   
            }
        </tbody>
        

     </table>
    </>
  )
}

export default Example12