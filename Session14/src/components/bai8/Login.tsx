import { Component } from "react";
import "./Login.css";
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
    const handleEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ email: event.target.value });
    };
    const handlePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({ password: event.target.value });
    };
    const handleChange = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      const validAccount = localAccount.filter(account => account.email === this.state.email && account.password === this.state.password);
      if(validAccount.length != 0){
        alert("Đăng nhập thành công");
      }else{
        alert("đăng nhập thất bại");
      }
    };
    return (
      <form className="form">
        <h2>Đăng nhập tài khoản</h2>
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
        <button type="submit" onClick={handleChange}>
          Đăng kí
        </button>
      </form>
    );
  }
}
