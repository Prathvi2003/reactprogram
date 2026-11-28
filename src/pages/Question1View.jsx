import { Component } from 'react';
import BackToHome from '../components/BackToHome';

// 1. React Props (using destructured props)
function StudentInfo({ name, course }) {
  return (
    <div className="info-box">
      <h3>React Props</h3>
      <p>Name: {name}</p>
      <p>Course: {course}</p>
    </div>
  );
}

// 2. Default Properties (using ES6 default parameter)
function GuestGreeting({ name = 'Guest' }) {
  return (
    <div className="info-box">
      <h3>Default Properties</h3>
      <p>Welcome, {name}</p>
    </div>
  );
}

// 3. this Operator (class component using this.state and bound method)
class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.handleIncrement = this.handleIncrement.bind(this);
  }

  handleIncrement() {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  }

  render() {
    return (
      <div className="info-box">
        <h3>this Operator</h3>
        <p>Count: {this.state.count}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={this.handleIncrement}
        >
          Increment
        </button>
      </div>
    );
  }
}

function Question1View({ onBack }) {
  return (
    <section className="card">
      <h1 className="page-title">Question 1</h1>
      <p className="page-subtitle">
        React Props, Default Properties and this Operator
      </p>

      <div className="section-stack">
        <StudentInfo name="Prathvi" course="MCA" />
        <GuestGreeting />
        <ClassCounter />
      </div>

      <BackToHome onBack={onBack} />
    </section>
  );
}

export default Question1View;
