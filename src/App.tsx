import { useState } from "react";

import RantingCard from "./components/RatingCard/RatingCard";
import ThankyouCard from "./components/ThankyouCard/ThankyouCard";

import "./App.css";

function App() {
  return (
    <main>
      <div className="rating-thankyou" data-rating-container>
        <RantingCard />

        <ThankyouCard />
      </div>
    </main>
  );
}

export default App;
