import { Component } from "react";
import "./Register.css";
interface Product {
    name: string;
    email: string;
    password: string;
    phone: string;
}
const localAccount: Product[] = JSON.parse(localStorage.getItem("accounts") || "[]");
export default class SubmitForm extends Component<object, Product> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      phone: "",
    };
  }
  render() {
    const handleName = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ name: event.target.value });
    };
    const handleEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ email: event.target.value });
    };
    const handlePhone = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ phone: event.target.value });
    };
    const handlePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ password: event.target.value });
    };
    const handleChange = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      const newProduct = {
        name: this.state.name,
        email: this.state.email,
        password: this.state.password,
        phone: this.state.phone,
      };
      localAccount.push(newProduct);
      localStorage.setItem("accounts", JSON.stringify(localAccount));
    };
    return (
      <form className="form">
        <h2>Đăng ký tài khoản</h2>
        <div>
          <label>Tên sinh viên</label>
          <input type="text" value={this.state.name} onChange={handleName}></input>
        </div>
        <div>
          <label>Email</label>
          <input
            type="text"
            value={this.state.email}
            onChange={handleEmail}
          ></input>
        </div>
        <div>
          <label>Mật khẩu</label>
          <input
            type="password"
            value={this.state.password}
            onChange={handlePassword}
          ></input>
        </div>
        <div>
          <label>Số điện thoại</label>
          <input
            type="text"
            value={this.state.phone}
            onChange={handlePhone}
          ></input>
        </div>
        <button type="submit" onClick={handleChange}>
          Đăng kí
        </button>
      </form>
    );
  }
}
