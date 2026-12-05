const ChoiceOption = ({ questionId, option, onAnswer }) => {
  const handleChange = () => {
    onAnswer(questionId, option.value);
  };

  return (
    <label className="choice-option">
      <input type="radio" name={`question-${questionId}`} value={option.value} onChange={handleChange} />
      {option.label}
    </label>
  );
};

export default ChoiceOption;
