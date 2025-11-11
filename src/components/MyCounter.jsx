import React, { Component } from "react";
import CounterDisplayer from "./CounterDisplayer";
import "../assets/index.css";
import EvenCounterDisplayer from "./EvenCounterDisplayer";

export default class MyCounter extends Component {

  state = {
    count: 0,
    evenCount: 0,
  };

  allClicksCounter = () => {
    this.setState((prevState) => {
      const newCount = prevState.count + 1;
      const newEven = newCount % 2 === 0 ? newCount : prevState.evenCount;

      // console.log(this.state.evenCount + " and " + this.state.count);
      return {
        count: newCount,
        evenCount: newEven,
      };
    });
  };

  render() {
    return (
      <>
        <div className="container">
          <button onClick={this.allClicksCounter} className="simple-button">
            Click here
          </button>
          <CounterDisplayer count={this.state.count} />
          <EvenCounterDisplayer evenCount={this.state.evenCount} />
        </div>
      </>
    );
  }
}
