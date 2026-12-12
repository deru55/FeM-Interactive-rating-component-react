import { useState, useRef } from "react";

import RatingCard from "./components/RatingCard/RatingCard";
import ThankyouCard from "./components/ThankyouCard/ThankyouCard";

import "./App.css";

function App() {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [hasFormError, setHasFormError] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");

  const thankyouHeadingRef = useRef<HTMLHeadingElement>(null);

  const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!selectedOption) {
      setHasFormError(true);
    } else {
      setHasFormError(false);
      setIsFormSubmitted(true);

      requestAnimationFrame(() => {
        thankyouHeadingRef.current?.focus();
      });
    }
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSelectedOption(e.currentTarget.value);
    setHasFormError(false);
  };

  return (
    <main>
      <div
        className={`rating-thankyou ${isFormSubmitted ? "rating-thankyou--submitted" : ""}`}
        data-rating-container
      >
        <RatingCard
          isFormSubmitted={isFormSubmitted}
          hasFormError={hasFormError}
          selectedOption={selectedOption}
          handleFormSubmit={handleFormSubmit}
          handleRadioChange={handleRadioChange}
        />

        <ThankyouCard
          isFormSubmitted={isFormSubmitted}
          selectedOption={selectedOption}
          headingRef={thankyouHeadingRef}
        />
      </div>
    </main>
  );
}

export default App;
