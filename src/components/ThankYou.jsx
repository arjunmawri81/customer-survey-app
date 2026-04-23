import { useEffect } from "react";
import "./ThankYou.css";

const ThankYou = ({ setScreen }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen("welcome");
    }, 5000);

    return () => clearTimeout(timer);
  }, [setScreen]);

  return (
    <div className="thank-container">
      <div className="thank-card">

        <h1 className="thank-title">Thank You! 🎉</h1>

        <p className="thank-text">
          We truly appreciate your feedback.
        </p>

        <p className="thank-sub">
          Your response helps us improve our service.
        </p>

        <div className="tick">✔</div>

        <p className="redirect-text">
          Redirecting to home in 5 seconds...
        </p>

      </div>
    </div>
  );
};

export default ThankYou;