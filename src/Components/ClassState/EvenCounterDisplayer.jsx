import { Component } from "react";

class EvenCounterDisplayer extends Component {
  render() {
    const { clickCount } = this.props;

    // Determine the latest even click count to display
    const evenClickCount = clickCount % 2 === 0 ? clickCount : clickCount - 1;

    return (
      <div>
        <h3>Even Click Count:{evenClickCount}</h3>
      </div>
    );
  }
}

export default EvenCounterDisplayer;
