const RegisterForm = () => (
  <form className="register-form">
    <label htmlFor="register-name">Nombre</label>
    <input id="register-name" type="text" />

    <label htmlFor="register-email">Correo</label>
    <input id="register-email" type="email" aria-describedby="email-hint" />
    <p id="email-hint">Usa tu correo institucional.</p>

    <label htmlFor="register-career">Carrera</label>
    <input id="register-career" type="text" />

    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;
