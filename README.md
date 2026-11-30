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
    Header.jsx           <header> con el título de la app
    Footer.jsx           <footer> con el pie
    Panel.jsx            <section> con su <h2>; el contenido llega por children
    RegisterForm.jsx     nombre, correo y carrera, con label + htmlFor
    QuestionCard.jsx     <fieldset> con <legend>, «Pregunta N de M» y children
    ChoiceOption.jsx     un radio con su texto
    TextAnswer.jsx       un <textarea> con su etiqueta
    AdminQuestionForm.jsx texto, tipo, opciones, obligatoria y «Agregar pregunta»
```

- Los datos llegan por props desde `App.jsx`: ningún componente importa `questions`.
- `formatProgress` (en `QuestionCard.jsx`) es una función pura.
- `QuestionCard` no sabe si recibe `ChoiceOption` o `TextAnswer`: llegan como `children`.

## Declaración de uso de IA

Usé Claude (Anthropic), a través de Claude Code, como asistente para preparar
este laboratorio: generó la estructura del proyecto, los componentes y este
README siguiendo el libro *React sin magia* (secciones 02-08 a 03-07) y las
diapositivas de la Unidad 2. Revisé el código, lo ejecuté y comprobé en
DevTools → Accessibility el nombre accesible de cada campo y de cada pregunta.
