import React from "react";
class ClassComponent extends React.Component {
  state = {
    count: 0,
  };

  componentDidMount() {
    console.log("count is updateing...");
  }

  componentDidUpdate() {
    console.log("compotent did update");
  }

  componentWillUnmount() {}

  Increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return (
      <div>
        <h1>Hello welcome to class component: </h1>
        <h1>{this.state.count}</h1>

        <button
          onClick={() => {
            this.Increment();
          }}
        >
          Click me
        </button>
      </div>
    );
  }
}

export default ClassComponent;
