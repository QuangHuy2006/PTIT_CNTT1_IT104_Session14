import { Component } from "react";
import "./SubmitForm.css";
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
export default class SubmitForm extends Component<object, Product> {
  constructor(props: object) {
    super(props);
    this.state = {
      id: 0,
      name: "",
      price: 0,
      quantity: 0,
    };
  }
  render() {
    const handleName = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ name: event.target.value });
    };
    const handleId = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ id: +event.target.value });
    };
    const handlePrice = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ price: +event.target.value });
    };
    const handleQuantity = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ quantity: +event.target.value });
    };
    const handleChange = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      const newProduct = {
        id: this.state.id,
        name: this.state.name,
        price: this.state.price,
        quantity: this.state.quantity,
      };
      console.log(newProduct);
    };
    return (
      <form className="form">
        <h2>Thêm mới sản phẩm</h2>
        <div>
          <label>Mã sản phẩm</label>
          <input type="text" value={this.state.id} onChange={handleId}></input>
        </div>
        <div>
          <label>Tên sản phẩm</label>
          <input
            type="text"
            value={this.state.name}
            onChange={handleName}
          ></input>
        </div>
        <div>
          <label>Giá sản phẩm</label>
          <input
            type="text"
            value={this.state.price}
            onChange={handlePrice}
          ></input>
        </div>
        <div>
          <label>Số lượng</label>
          <input
            type="number"
            value={this.state.quantity}
            onChange={handleQuantity}
          ></input>
        </div>
        <button type="submit" onClick={handleChange}>
          Đăng kí
        </button>
      </form>
    );
  }
}
