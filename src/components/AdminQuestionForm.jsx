const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <label htmlFor="admin-question-text">Texto de la pregunta</label>
    <input id="admin-question-text" type="text" />

    <label htmlFor="admin-question-type">Tipo</label>
    <select id="admin-question-type" defaultValue="single">
      <option value="single">Opción única</option>
      <option value="text">Texto libre</option>
    </select>

    <label htmlFor="admin-question-options">Opciones</label>
    <textarea id="admin-question-options" rows={4} aria-describedby="admin-options-hint" />
    <p id="admin-options-hint">Escribe una opción por línea.</p>

    <label htmlFor="admin-question-required">
      <input id="admin-question-required" type="checkbox" />
      Obligatoria
    </label>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
