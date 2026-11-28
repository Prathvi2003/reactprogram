import { useReducer } from 'react';
import BackToHome from '../components/BackToHome';

function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1;
    case 'DECREMENT':
      return state - 1;
    case 'RESET':
      return 0;
    default:
      return state;
  }
}

function Question2View({ onBack }) {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <section className="card">
      <h2 className="page-title">Counter Application</h2>

      <div className="counter-value">{count}</div>
      <p className="counter-label">Current Count</p>

      <div className="btn-row">
        <button
          type="button"
          className="btn btn-decrement"
          onClick={() => dispatch({ type: 'DECREMENT' })}
        >
          − Decrement
        </button>

        <button
          type="button"
          className="btn btn-increment"
          onClick={() => dispatch({ type: 'INCREMENT' })}
        >
          + Increment
        </button>
      </div>

      <button
        type="button"
        className="btn-reset"
        onClick={() => dispatch({ type: 'RESET' })}
      >
        Reset
      </button>

      <BackToHome onBack={onBack} />
    </section>
  );
}

export default Question2View;
