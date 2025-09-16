import React, { Component } from 'react'

interface IPropsAvatar{
    person:{
        name : string;
        img : string;
    }
    isHide ?: boolean; //optional
    age? : number;
    size: number;
    onClick: () => void;
}

export default class Avatar extends Component<IPropsAvatar> {
  static defaultProps ={
    age: 20, // default neu ko truyen gi
  }
  render() {
    const {person, size} = this.props
    return (
      <div>
        {/* <img src={this.props.person.img} 
            alt={this.props.person.img}
            width={this.props.size}
            height={this.props.size} /> */}
        <img src={person.img} 
            alt={person.name}
            width={size}
            height={size} />
        
        <h2>Hello {this.props.person.name}</h2>
        <button onClick={this.props.onClick}>btn</button>
      </div>
    )
  }
}
