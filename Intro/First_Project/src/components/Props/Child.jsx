import React from 'react'

const Child = ({mobile}) => {

    console.log({mobile})
  return (
    <div>
      <h3>child</h3>
      {props.children}
      
      
      {
        props.product.data.map((ele,inddex) => {
          return(
            <li key={inddex}> {ele}</li>
          )
        })

        
      }


    {
      <>
      <li>{props.product.mobile.brand}</li>
      <li>{props.product.mobile.ram}</li>
      <li>{props.product.mobile.launch}</li>


      
      </>
    }  
       
    
      
    </div>
  )
}

export default Child
