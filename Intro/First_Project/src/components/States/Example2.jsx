import React from 'react'
import { useState } from 'react';

let Example2=()=> {
    let [skills, setSkills]= useState(["html", "css", "js", "react"]);
    console.log(skills)
  return (
    <div>
        <h1>Example2</h1>
        <ol>
            {
                skills.map((ele) => {
                    return <li>
                        {ele}
                    </li>
                })
            }
        </ol>
    </div>
  )
}

export default Example2