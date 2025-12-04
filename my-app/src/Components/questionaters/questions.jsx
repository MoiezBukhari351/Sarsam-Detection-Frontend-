import React from "react";


function Question({ questionId, questionText, onAnswerSelect }) {
  return (

    <div className="container my-3 p-3 border rounded bg-light">
      <h5 className="mb-3">
        {`${questionId}) ${questionText}`}
      </h5>

      <div className="d-flex flex-wrap">
        {['Worst', 'Average', 'Good', 'Best'].map((option) => (
          <div key={option} className="form-check me-4">
            <input
              className="form-check-input"
              type="radio"
              name={questionId}
              value={option}
              id={`${questionId}-${option}`}
              onChange={(e) => onAnswerSelect(questionId, e.target.value)}
            />
            <label
              className="form-check-label"
              htmlFor={`${questionId}-${option}`}
            >
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Question;
