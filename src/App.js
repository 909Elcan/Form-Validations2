import { useState } from "react";
import Quiz from "./components/Quiz";
import Sidebar from "./components/Sidebar";
import "./App.css";

export default function App() {
  const [index, setIndex] = useState(0);

  return (
    <main className="quizLayout">
      <section className="quizContent">
        <Quiz index={index} setIndex={setIndex} />
      </section>
      <Sidebar index={index} setIndex={setIndex} />
    </main>
  );
}
