import React, { Component } from 'react'

export default class EvenCounterDisplayer extends Component {
    render() {
    return (
      <>
        {/* <h1>Clicked {this.props.evenCount} times</h1> */}
        <h1>Even clicks counter: {this.props.evenCount}</h1>
      </>
    );
  }
  
}
