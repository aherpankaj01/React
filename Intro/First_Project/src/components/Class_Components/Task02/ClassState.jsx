import { Component } from "react";

class ClassState extends Component{


    state = {
        name:"pankaj",
        age:24,
        skills:["html", "css", "js", "react js"]
    }


    
    render () {
        return (
            <>
            <h1>{this.state.name}</h1>
            <h1>{this.state.age}</h1>
             {
                this.state.skills.map(( ele, index)=> {
                    return(
                        <> 
                        <li key={index}> {ele}</li>
                        </>
                    )

                })
             }

             <button onClick={()=> {
                this.setState({name:"aher pankaj"})
             }}>Update</button>

            </>
        )
    }
}

export default ClassState;