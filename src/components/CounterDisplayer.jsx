import React, { Component } from 'react'


export default class CounterDisplayer extends Component {

  render() {
    return (
      <>
        {/* <h1>count: {this.props.count}</h1> */}
        <h1>All clicks counter: {this.props.count}</h1>
      </>
    );
  }
}
