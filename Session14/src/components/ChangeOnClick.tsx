import React, { Component } from 'react'
interface Value {
    name: string;
}
export default class ChangeOnClick extends Component<object,Value> {
    constructor(props: object){
        super(props);
        this.state = {
            name: "quang huy"
        }

    }
    render() {
        const handleChange = () => {
            this.setState({name: "qhuy"});
        }
        return (
      <div style={{display: "flex", flexDirection: "column"}}>
        Name: {this.state.name};
        <button onClick={handleChange}>Change State</button>
      </div>
    )
  }
}
