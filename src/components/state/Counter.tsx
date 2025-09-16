import React, { Component } from 'react'

interface ICounterTsProps{
    count : number,
}

export default class Counter extends Component<object, ICounterTsProps> {
    constructor(props: object){
        super(props);
        this.state = {
            count : 1,
        }
    }
  render() {
    const handleIncrement = ()=>{
        this.setState((preState) =>({
            count: preState.count + 1,
        }));
    };

    return (
      <div>
        <p>So lan lan click : {this.state.count}</p>
        <button onClick={handleIncrement}>click me</button>
      </div>
    )
  }
}
