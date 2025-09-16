import React, { Component } from 'react'

interface StatesTypes{
    username : string,
}

export default class InputEvent extends Component<object, StatesTypes> {
    constructor(props: object){
        super(props);

        this.state = {
            username: "",
        };
    }

    render() {
        const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>): void=>{
            this.setState({
                username: e.target.value
            });
        }
        console.log(this.state.username);
    return (
        <>
            <label htmlFor="">ur name</label>
            <input type="text"
                    value={this.state.username}
                    title='username'
                    onChange={handleChangeUsername} />

            <p>hi {this.state.username}</p>
        </>
    )
  }
}
