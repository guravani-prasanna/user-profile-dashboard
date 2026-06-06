import { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'testuser' && password === 'password') {
      setError('');
      onLogin();
    } else {
      setError('Invalid username or password. Use testuser/password');
    }
  };

  return (
    <section aria-labelledby="login-heading" className="card-container">
      <h1 id="login-heading">Login</h1>
      <form onSubmit={handleSubmit} data-testid="login-form">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            data-testid="username-input"
            aria-required="true"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            data-testid="password-input"
            aria-required="true"
          />
        </div>

        <div data-testid="login-error" role="alert" className="error-message">
          {error && <p>{error}</p>}
        </div>

        <button type="submit" data-testid="login-button">Login</button>
      </form>

      <div className="demo-credentials">
        <p><strong>Demo Credentials</strong></p>
        <p>Username: testuser</p>
        <p>Password: password</p>
      </div>
    </section>
  );
}

export default Login;
