import { useState } from 'react';

export function Login({ onLogin }) {
  const [role, setRole] = useState('teacher');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert('Por favor, preencha o e-mail.');

    if (role === 'teacher') {
      onLogin({ role: 'teacher', name: 'Profa. Helena', email });
    } else {
      onLogin({ role: 'student', email });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon">🎓</div>
          <h2>Portal Escolar</h2>
          <p>Entre com suas credenciais para continuar</p>
        </div>

        <div className="role-selector">
          <button
            type="button"
            className={role === 'teacher' ? 'active' : ''}
            onClick={() => setRole('teacher')}
          >
            Professor(a)
          </button>
          <button
            type="button"
            className={role === 'student' ? 'active' : ''}
            onClick={() => setRole('student')}
          >
            Aluno(a)
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>E-mail</label>
            <input
              type="email"
              placeholder={
                role === 'teacher'
                  ? 'prof@escola.com'
                  : 'ana@escola.com'
              }
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Entrar no Sistema
          </button>
        </form>
      </div>
    </div>
  );
}