const TextAnswer = ({ questionId, value, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="text-answer">
      <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
      <textarea
        id={`question-${questionId}-answer`}
        name={`question-${questionId}`}
        rows={4}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
