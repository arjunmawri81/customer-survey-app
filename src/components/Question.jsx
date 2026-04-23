import { useState } from "react";
import questions from "../data/questions";
import "./Question.css";

const Question = ({ setScreen }) => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showModal, setShowModal] = useState(false);

  const currentQuestion = questions[index];

  // ✅ SUBMIT FUNCTION (multi-user support)
  const handleSubmit = () => {
    const existingData =
      JSON.parse(localStorage.getItem("surveyData")) || [];

    const newEntry = {
      sessionId: Date.now(),
      status: "COMPLETED",
      answers: answers,
    };

    localStorage.setItem(
      "surveyData",
      JSON.stringify([...existingData, newEntry])
    );

    setScreen("thankyou");
  };

  // ✅ NEXT LOGIC (Next = Skip if no answer)
  const handleNext = () => {
    // अगर answer नहीं दिया तो null mark कर (optional but clean)
    if (answers[currentQuestion.id] === undefined) {
      setAnswers({
        ...answers,
        [currentQuestion.id]: null,
      });
    }

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      setShowModal(true);
    }
  };

  return (
    <div className="q-container">
      <div className="q-card">

        {/* Progress */}
        <div className="progress">
          <p>{index + 1} / {questions.length}</p>
          <div className="bar">
            <div
              className="fill"
              style={{
                width: `${((index + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <h2 className="q-text">{currentQuestion.text}</h2>

        {/* Rating */}
        {currentQuestion.type === "rating" && (
          <div className="rating">
            {Array.from(
              { length: currentQuestion.scale },
              (_, i) => i + 1
            ).map((num) => (
              <button
                key={num}
                className={
                  answers[currentQuestion.id] === num
                    ? "active-btn"
                    : "rating-btn"
                }
                onClick={() =>
                  setAnswers({
                    ...answers,
                    [currentQuestion.id]: num,
                  })
                }
              >
                {num}
              </button>
            ))}
          </div>
        )}

        {/* Text Input */}
        {currentQuestion.type === "text" && (
          <input
            className="input-box"
            type="text"
            placeholder="Type your answer..."
            value={answers[currentQuestion.id] || ""}
            onChange={(e) =>
              setAnswers({
                ...answers,
                [currentQuestion.id]: e.target.value,
              })
            }
          />
        )}

        {/* Buttons */}
        <div className="nav-btns">
          <button
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Prev
          </button>

          {/* ✅ Only Next button (Skip removed) */}
          <button onClick={handleNext}>
            {index === questions.length - 1 ? "Submit" : "Next"}
          </button>
        </div>

      </div>

      {/* ✅ Custom Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Submit Survey</h3>
            <p>Are you sure you want to submit?</p>

            <div className="modal-btns">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>

              <button onClick={handleSubmit}>
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Question;