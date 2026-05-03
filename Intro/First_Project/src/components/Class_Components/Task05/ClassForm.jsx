import { Component } from "react";

class ClassForm extends Component {
    
    state= {
        name:"",
        mobile:""
    }

    render() {
        return(
            <>
            <label htmlFor="">name: </label>
            <input type="text" name="" id="" placeholder="please enter your name: " onChange={((e) => {
                this.setState({name:e.target.value})
            })}/>
            <br /> <br />
            <label htmlFor=""> mobile: </label>
            <input type="tel" name="" id=""  placeholder="please enter you mobile number: " onChange={((e) => {
                this.setState({mobile:e.target.value})
            })}/>
            <br /> <br />
            <button onClick={console.log(this.state)}>Submit</button>
            </>
        )
    }
}

export default ClassForm