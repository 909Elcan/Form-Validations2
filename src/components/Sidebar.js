import { questions } from "./QuestionCard";
import "./Sidebar.css";

export default function Sidebar({ index, setIndex }) {
  return (
    <aside className="sidebar">
      <h2>Suallar</h2>

      {questions.map((question, i) => (
        <button
          key={question.id}
          type="button"
          className={index === i ? "isActive" : ""}
          onClick={() => setIndex(i)}
        >
          {i + 1}
        </button>
      ))}
    </aside>
  );
}