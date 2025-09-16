import React, { Component } from 'react'

interface ChildrenProps{
    childName : string;
}

export default class Children extends Component<ChildrenProps> {
  render() {
    const {childName} = this.props;

    return(
        <span>Hello, {childName}!</span>
    )
  }
}
