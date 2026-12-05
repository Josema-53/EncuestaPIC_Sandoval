# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y
administración, apiladas en una sola página. Todavía no tiene estado: los
formularios se ven, pero no guardan nada (eso llega en el Laboratorio 2).

## Cómo ejecutarlo

Requisitos: Node 22 LTS o superior.

```bash
npm install
npm run dev
```

Abre la dirección que muestra la terminal (por defecto http://localhost:5173).

## Estructura

```
src/
  main.jsx               montaje con createRoot y StrictMode
  App.jsx                apila las tres pantallas, cada una en un Panel
  index.css
  data/
    questions.js         las 3 preguntas de prueba del kit
  components/
    Header.jsx           <header> con el título y «Respondiste N de 3 preguntas»
    Footer.jsx           <footer> con el pie
    Panel.jsx            <section> con su <h2>; id con useId, contenido por children
    RegisterForm.jsx     nombre, correo y carrera, con label + htmlFor
    QuestionCard.jsx     <fieldset> con <legend>, «Pregunta N de M» y children
    ChoiceOption.jsx     un radio con su texto
    TextAnswer.jsx       un <textarea> con su etiqueta
    AdminQuestionForm.jsx texto, tipo, opciones, obligatoria y «Agregar pregunta»
```

- Los datos llegan por props desde `App.jsx`: ningún componente importa `questions`.
- `formatProgress` (en `QuestionCard.jsx`) es una función pura.
- `QuestionCard` no sabe si recibe `ChoiceOption` o `TextAnswer`: llegan como `children`.

## Eventos y estado (Laboratorio 2)

- **Dónde vive el state:** `answers` vive en `App`, con `useState({})`. Es un objeto
  `{ idDePregunta: valor }`.
- **Qué baja por props:** cada `ChoiceOption` recibe `checked` y `TextAnswer` recibe
  `value`, calculados a partir de `answers`. El `Header` recibe `answered` y `total`.
- **Qué sube por eventos:** al cambiar una opción o el texto, el componente llama a
  `onAnswer(questionId, value)`. `App` reemplaza el objeto con spread:
  `setAnswers((prev) => ({ ...prev, [questionId]: value }))`.
- **Dato derivado:** el número de respuestas se calcula de `answers` en cada render;
  no se guarda en otro `useState`.
- **Borrar mis respuestas:** `<button type="button" onClick={handleClear}>` vuelve
  `answers` a `{}`; está deshabilitado si no hay respuestas.
- **Panel:** recibe solo `title` y `children` y genera el id de su `<h2>` con `useId`.

## Declaración de uso de IA

Usé Claude (Anthropic), a través de Claude Code, como asistente para reparar
este laboratorio y crear este README. Revisé el código, lo ejecuté  y comprobé en DevTools 
→ Accessibility el nombre accesible de cada campo y de cada pregunta. Cuando daba errores 
usaba la IA para la corrección de los mismos

En el Laboratorio 2 también usé Claude Code para agregar los eventos, el state y
el Panel con useId, siguiendo las secciones 03-08 a 03-13 del libro.
