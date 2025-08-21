import { Component } from "react";
import "./style.css";

interface StateType {
  time: number;
  isRunning: boolean;
}
export default class timer extends Component<object, StateType> {
  constructor(props: object) {
    super(props);
    this.state = {
      time: 0,
      isRunning: false,
    };
  }
  render() {
    const handleStart = () => {
        setInterval(() => {
            this.setState({time: this.state.time + 1, isRunning: true});
        }, 1000);
    };
    const handlePause = () => {
        
    };
    const handleReset = () => {
        this.setState({time: 0, isRunning: false});
        clearInterval(this.state.time);
    };
    return (
      <div className="timer-container">
        <div className="timer-header">
          <h1 className="timer-title">Đồng Hồ Đếm Thời Gian</h1>
        </div>
        <div className="mode-selector">
          <button className="mode-btn active" data-mode="stopwatch">
            Bấm Giờ
          </button>
        </div>
        <div className="time-display" id="timeDisplay">
          {this.state.time}
        </div>
        <div className="progress-bar">
          <div className="progress-fill" id="progressFill" />
        </div>
        <div className="controls">
          {this.state.isRunning ? (
            <>
              <button
                className="control-btn pause-btn"
                id="pauseBtn"
                style={{ display: "none" }}
              >
                Tạm Dừng
              </button>
            </>
          ) : (
            <><button className="control-btn start-btn" id="startBtn" onClick={handleStart}>
            Bắt Đầu
          </button></>
          )}
          <button className="control-btn reset-btn" id="resetBtn" onClick={handleReset}>
            Đặt Lại
          </button>
        </div>
        <div className="status-message" id="statusMessage" />
      </div>
    );
  }
}
