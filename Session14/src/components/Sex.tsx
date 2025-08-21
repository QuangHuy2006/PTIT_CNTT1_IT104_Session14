import { Component, type ChangeEvent } from "react";
interface Sex {
  sex: string;
  isSubmitted: boolean;
}
export default class Sex extends Component<object, Sex> {
  constructor(props: object) {
    super(props);
    this.state = {
      sex: "",
      isSubmitted: false,
    };
  }
  render() {
    const handleChoice = (event: ChangeEvent<HTMLInputElement>) => {
      this.setState({ isSubmitted: false });
      this.setState({ sex: event.target.value });
    };
    const handleChange = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      this.setState({ isSubmitted: true });
    };
    return (
      <form>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span>
            {this.state.isSubmitted ? (
              <>Giới tính: {this.state.sex}</>
            ) : (
              <>Giới tính: </>
            )}
          </span>
          <div>
            <input
              type="radio"
              value="Nam"
              name="sex"
              onChange={handleChoice}
            />
            Nam
          </div>
          <div>
            <input type="radio" value="Nữ" name="sex" onChange={handleChoice} />
            Nữ
          </div>
          <button onClick={handleChange}>Submit</button>
        </div>
      </form>
    );
  }
}
