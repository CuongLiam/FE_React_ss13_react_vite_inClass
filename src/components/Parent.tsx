import React, { Component } from 'react'
import Children from './Children';

interface ParentProps{
    username : string
}


export default class Parent extends Component<ParentProps> { 
    render() {
        const {username} = this.props;

        return(
            <div>
                <h3>Parent Component: {username}</h3>
                <div>
                    Children Component: <Children childName={username}/>
                </div>
            </div>
        );
    }
}
