const TextAnswer = ({ questionId }) => (
  <div className="text-answer">
    <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
    <textarea id={`question-${questionId}-answer`} name={`question-${questionId}`} rows={4} />
  </div>
);

export default TextAnswer;
