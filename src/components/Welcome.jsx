import "./Welcome.css";

const Welcome = ({ setScreen }) => {
  return (
    <div className="container">
      <div className="card">
        
        <h1 className="title">Customer Feedback Survey</h1>

        <p className="subtitle">
          Welcome! Your feedback matters to us.
        </p>

        <p className="subtext">
          It will only take a few seconds to complete.
        </p>

        <p className="micro-text">
          ✔ Takes less than a minute
        </p>

        <button
          className="start-btn"
          onClick={() => setScreen("question")}
        >
          Begin Survey
        </button>

      </div>
    </div>
  );
};

export default Welcome;