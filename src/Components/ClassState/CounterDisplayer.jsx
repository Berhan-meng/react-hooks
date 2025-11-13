import React, { Component } from "react";

class CounterDisplayer extends Component {
  render() {
    return (
      <div>
        <h3>All Click: {this.props.clickCount} times</h3>
      </div>
    );
  }
}

export default CounterDisplayer;
