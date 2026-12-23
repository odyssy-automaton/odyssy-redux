"use client";
import { useState } from "react";
import NeuralNetwork from "./NeuralNetwork";
import OodaLoop from "./OodaLoop";

const VIEWS = ["The loop", "The network"];

/** Two takes on the same story: our path as an OODA loop, or a network that wakes up. */
export default function Network() {
  const [view, setView] = useState(0);
  return (
    <>
      <div className="views" role="group" aria-label="Choose a view">
        {VIEWS.map((v, i) => (
          <button key={v} type="button" aria-pressed={view === i} onClick={() => setView(i)}>{v}</button>
        ))}
      </div>
      {view === 0 ? <OodaLoop /> : <NeuralNetwork />}
    </>
  );
}
