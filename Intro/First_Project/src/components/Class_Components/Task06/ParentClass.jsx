import { Component } from "react";
import ChildClass from "./ChildClass";

class ParentClass extends Component {
    
    state = {
        name:"pankaj aher"
    }

    render () {
        return (
            <>
            <h1>Parent class</h1>
            
            <ChildClass data= {this.state.name}/>
            </>
        )
    }
}

export default ParentClass