
import '../styles/Register.css';

function Register() {
  return (
    <main className="register-page">
      <div className="register-card">
        <a href="#" className="register-logo">Dan<span>.</span></a>

        <h1>Create account</h1>
        <p className="register-description">
          Regístrate para comenzar.
        </p>

        <form className="register-form">
          <label htmlFor="register-name">Nombre completo</label>
          <input
            type="text"
            id="register-name"
            placeholder="Tu nombre"
          />

          <label htmlFor="register-email">Correo electrónico</label>
          <input
            type="email"
            id="register-email"
            placeholder="correo@ejemplo.com"
          />

          <label htmlFor="register-password">Contraseña</label>
          <input
            type="password"
            id="register-password"
            placeholder="Crea una contraseña"
          />

          <label htmlFor="register-confirm">Confirmar contraseña</label>
          <input
            type="password"
            id="register-confirm"
            placeholder="Repite tu contraseña"
          />

          <button type="button">Crear cuenta</button>
        </form>

        <p className="register-footer">
          ¿Ya tienes una cuenta? <a href="#">Inicia sesión</a>
        </p>
      </div>
    </main>
  );
}

export default Register;
