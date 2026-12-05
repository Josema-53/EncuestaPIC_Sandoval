const ChoiceOption = ({ questionId, option }) => {
  const handleChange = () => {
    console.log(`Pregunta ${questionId}: ${option.value}`);
  };

  return (
    <label className="choice-option">
      <input type="radio" name={`question-${questionId}`} value={option.value} onChange={handleChange} />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
