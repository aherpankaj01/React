import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

function ConditionalExapmle7() {


    let [name,setName]= useState("")
    let [mobile,setMobile] = useState("")
    let [gender,setGender] = useState("")
    let [user, setUser] =useState([])
    let [editIndex, setEditIndex] =useState("")
    let [skills,setSkills] =useState([])
    let [country,setCountry] =useState("")


    const handleCheckbox = (e) => {
    const value = e.target.value;

    if (e.target.checked) {
      setSkills([...skills, value]); // add
    } else {
      setSkills(skills.filter((item) => item !== value)); // remove
    }
  };


    let handaleSubmit =() => {

        let newEntry= {
            id: uuidv4(),
            userNmae: name,
            userMobile: mobile,
            userGender: gender,
            userSkills: skills,
            userCountry: country

        }

        setUser((prev) => 
            [...prev, newEntry]
        )
        

        setName("")
        setMobile("")
        setGender("")

    }


    let editUser =(index) => {
        let updatedata= user.map((ele) => {
            if (ele.id===id) {
                return{
                ...ele,
                userNmae: name,
                userMobile: mobile,
                userGender: gender,
                userSkills: skills,
                userCountry:country,
               id :id

            }
                
            } else {
                return ele;
                
            }
        })

    }

    let deleteUser =(index) => {

    }

  return (
   <>
   <form action="">
    <label htmlFor=""> Name : </label>
    <input type="text" name="" id="" placeholder='please enter the name: ' value={name}  onChange={((e) => setName(e.target.value))}/>
    <br /> <br />
    <label htmlFor=""> mobile : </label>
    <input type="tel" name="" id="" placeholder='please enter the number: ' value={mobile} onChange={((e) => setMobile(e.target.value))} />
    <br /> <br />
    <label htmlFor=""> Gender : </label>
    <input type="radio" name="Gender" id="" value="Male"  checked= {gender==="Male"} onChange={((e) => setGender(e.target.value))} />Male 
    <input type="radio" name="Gender" id=""  value="Female" checked= {gender==="Female"}  onChange={((e) => setGender(e.target.value))} />Female
    <br /> <br />
   <label htmlFor=""> skills</label> <br />
    <input type="checkbox"  value="html" onChange={handleCheckbox} /> html <br />
    <input type="checkbox"  value=" CSS" onChange={handleCheckbox} /> CSS <br />
    <input type="checkbox"  value="java" onChange={handleCheckbox} /> java <br />
    <input type="checkbox"  value="JS" onChange={handleCheckbox} /> JS <br />
    <input type="checkbox"  value="React " onChange={handleCheckbox} /> React 

    <br /> <br />

    <label htmlFor=""> Country: </label>
    <select value={country} onChange={(e) => setCountry(e.target.value)}>
    <option value="">Select Country</option>
    <option value="India">India</option>
    <option value="USA">USA</option>
    <option value="UK">UK</option>
    </select>

    <button onClick={(e) => {
        e.preventDefault();
        handaleSubmit();
        
    }}>Submit</button>
   </form>

   {
    user.length >0 ? (
        <table border="1" style={{ borderCollapse:"collapse", width:"100%", textAlign:"center"}}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>mobile</th>
                    <th>Gender</th>
                    <th>Skills</th>
                    <th>Country</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    user.map((ele,index) => {
                        return(
                            <tr key={index}>
                                <td>{ele.id.slice(0, 5)}</td>
                                <td>{ele.userNmae}</td>
                                <td>{ele.userMobile}</td>
                                <td>{ele.userGender}</td>
                                <td>{ele.userSkills}</td>
                                <td>{ele.userCountry}</td>
                                <td>
                                    <button onClick={() => editUser(index)}>Edit</button>
                                    <button onClick={() => deleteUser(index)}>delete</button>
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>

        </table>
    ) : (<h1>No data found</h1>)
   }
   </>
  )
}

export default ConditionalExapmle7
