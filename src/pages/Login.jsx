
import '../styles/Login.css';

function Login() {
  return (
    <main className="login-page">
      <div className="login-card">
        <a href="#" className="login-logo">Dan<span>.</span></a>

        <h1>Welcome back</h1>
        <p className="login-description">
          Inicia sesión para continuar.
        </p>

        <form className="login-form">
          <label htmlFor="login-email">Correo electrónico</label>
          <input
            type="email"
            id="login-email"
            placeholder="correo@ejemplo.com"
          />

          <label htmlFor="login-password">Contraseña</label>
          <input
            type="password"
            id="login-password"
            placeholder="Ingresa tu contraseña"
          />

          <button type="button">Iniciar sesión</button>
        </form>

        <p className="login-footer">
          ¿No tienes una cuenta? <a href="#">Regístrate</a>
        </p>
      </div>
    </main>
  );
}

export default Login;
