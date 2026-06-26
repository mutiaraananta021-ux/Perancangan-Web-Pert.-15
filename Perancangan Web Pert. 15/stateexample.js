import React from 'react';

class StateExample extends React.Component {
  constructor() {
    super(); 
    this.state = {
      count: 0
    };
    this.updateCount = this.updateCount.bind(this); 
  }

  updateCount() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return (
      <div>
        <p>You clicked {this.state.count} times</p>
        <button onClick={this.updateCount}>
          Click me
        </button>
      </div>
    );
  }
}

export default StateExample;