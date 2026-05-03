import { Component } from "react";

class ClassIncrement extends Component {
    state = {
        num1:0
    }

    render(){
        return (
            <>
            {this.state.num1}

            <button  onClick={() => {
                this.setState({num1:this.state.num1+1})
            }}>Increment</button>
            <button onClick={() => {
                this.setState({num1:this.state.num1-1})
            }}>decrement</button>
            <button onClick={() => {
                this.setState({num1:0})
            }}>reset</button>

            </>
        )
    }
        
    
        
    

}
export default ClassIncrement