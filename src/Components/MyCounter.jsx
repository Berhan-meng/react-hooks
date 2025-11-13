import React, { Component } from "react";
import CounterDisplayer from "./ClassState/CounterDisplayer";
import EvenCounterDisplayer from "./ClassState/EvenCounterDisplayer";

class MyCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      clickCount: 0,
    };
  }

  // Function to increase click count
  allClicksCounter = () => {
    this.setState((state) => ({
      clickCount: state.clickCount + 1,
    }));
  };

  render() {
    const { clickCount } = this.state;

    return (
      <div className="question12">
        <h1>Question 1 & 2</h1>
        <button className="click-btn" onClick={this.allClicksCounter}>
          Click Me!
        </button>

        {/* Display total click count */}
        <CounterDisplayer clickCount={clickCount} />

        {/* Display even click count */}
        <EvenCounterDisplayer clickCount={clickCount} />
      </div>
    );
  }
}

export default MyCounter;
