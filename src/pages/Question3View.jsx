import { useState } from 'react';
import BackToHome from '../components/BackToHome';

const VALID_PASSWORD = 'prathvi';

function Question3View({ onBack }) {
  const [passwordInput, setPasswordInput] = useState('');
  const [isValid, setIsValid] = useState(null);

  function handleCheckPassword(event) {
    event.preventDefault();
    setIsValid(passwordInput === VALID_PASSWORD);
  }

  return (
    <section className="card">
      <h2 className="page-title">Password Checking Application</h2>

      <form className="password-form" onSubmit={handleCheckPassword}>
        <input
          type="password"
          className="text-input"
          placeholder="Enter Password"
          value={passwordInput}
          onChange={(event) => setPasswordInput(event.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Check Password
        </button>
      </form>

      {isValid !== null && (
        <h3
          className={`status-msg ${isValid ? 'status-msg--ok' : 'status-msg--error'}`}
        >
          {isValid ? 'Password is Correct!' : 'Password is Incorrect!'}
        </h3>
      )}

      <BackToHome onBack={onBack} />
    </section>
  );
}

export default Question3View;
