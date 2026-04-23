import { useState } from "react";
import Welcome from "./components/Welcome.jsx";
import Question from "./components/Question.jsx";
import ThankYou from "./components/ThankYou.jsx";

function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div>
      {screen === "welcome" && <Welcome setScreen={setScreen} />}
      {screen === "question" && <Question setScreen={setScreen} />}
      {screen === "thankyou" && <ThankYou setScreen={setScreen} />}
    </div>
  );
}

export default App;