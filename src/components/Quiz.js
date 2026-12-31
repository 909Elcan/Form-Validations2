import React, { useState } from "react";
import { questions } from "./QuestionCard";
import "./Quiz.css";

export default function Quiz({ index, setIndex }) {
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const sualar = questions[index];

    const handleNext = () => {
        if (index < questions.length - 1) {
            setIndex(index + 1);
        }
    }

    const handlePrev = () => {
        if (index > 0) {
            setIndex(index - 1);
        }
    }

    const handleAnswer = (option) => {
        setSelectedAnswers((prev) => ({
            ...prev,
            [sualar.id]: option,
        }));
    };

    const correctCount = questions.filter(
        (question) => selectedAnswers[question.id] === question.answer
    ).length;

    return (
        <>
            <h1 style={{ textAlign: "center" }}>Quiz Title</h1>
            <div className="container">
                {showResults ? (
                    <section className="quizResults">
                        <h2>Nəticə: {correctCount} / {questions.length} düzgün</h2>
                        <ol>
                            {questions.map((question) => {
                                const selected = selectedAnswers[question.id];
                                const isCorrect = selected === question.answer;

                                return (
                                    <li
                                        key={question.id}
                                        className={isCorrect ? "quizResultCorrect" : "quizResultIncorrect"}
                                    >
                                        <p>{question.text}</p>
                                        <p>Seçimin: {selected || "Cavab verilməyib"}</p>
                                        <p>Düzgün cavab: {question.answer}</p>
                                        <strong>{isCorrect ? "Düzgün" : "Səhv"}</strong>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                ) : (
                    <>
                        <div className="questions">
                            <div className="questionBox">
                                <p>{sualar.text}</p>
                            </div>
                            <div className="answerBox">
                                {sualar.options.map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        onClick={() => handleAnswer(option)}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="questionExplanation">
                            <h3>İzah</h3>
                            <p>{sualar.explanation}</p>
                        </div>

                        <div className="Progress">
                            {index > 0 && (
                                <button type="button" className="ProgressPrev" onClick={handlePrev}>
                                    ← Prev
                                </button>
                            )}
                            {index < questions.length - 1 ? (
                                <button type="button" onClick={handleNext}>
                                    Next →
                                </button>
                            ) : (
                                <button type="button" onClick={() => setShowResults(true)}>
                                    Son
                                </button>
                            )}
                        </div>
                    </>
                )}
            </div>

        </>
    )
}


