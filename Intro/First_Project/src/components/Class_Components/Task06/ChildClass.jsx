import { Component } from "react";

class ChildClass extends Component {
    render () {
        return (
            <>
            <h1>child class</h1>
            <h1>{this.props.data}</h1>
            </>
        )
    }
}

export default ChildClass