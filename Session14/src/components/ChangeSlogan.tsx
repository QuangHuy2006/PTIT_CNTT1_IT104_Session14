import React, { Component } from 'react'
interface Value {
    name: string;
}
export default class ChangeOnClick extends Component<object,Value> {
    constructor(props: object){
        super(props);
        this.state = {
            name: "Học code để đi làm"
        }

    }
    render() {
        const handleChange = () => {
            this.setState({name: "Học code sẽ thành công. Cố lên!!!"});
        }
        return (
      <div style={{display: "flex", flexDirection: "column"}}>
        Slogan: {this.state.name};
        <button onClick={handleChange}>Change State</button>
      </div>
    )
  }
}
