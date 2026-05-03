import React from 'react'
import { useState } from 'react';

let Example3=()=> {
    let [skills, setSkills]= useState(["html", "css", "js", "react"]);
    console.log(skills)
  return (
    <div>
        <h1>Example2</h1>
        <table border={1}>
            <th>Skills</th>
            {
                skills.map((ele) => {
                    return (
                        <tr><td>{ele}</td></tr>
                    )
                    
                })
            }

        </table>
            
    </div>
  )
}

export default Example3