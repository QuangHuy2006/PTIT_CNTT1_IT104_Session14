import { Component } from "react";
interface Username {
  name: string;
}
export default class Exercise1 extends Component<object, Username> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "Tôn Phạm Quang Huy",
    };
  }
  render() {
    return <h1>Name: {this.state.name}</h1>;
  }
}
