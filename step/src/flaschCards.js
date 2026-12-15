import { useState } from "react";
import "./style.css";
const Cards = [
  {
    id: 3457,
    question: "What language is React Based on ?",
    answer: "javascript",
  },
  {
    id: 7336,
    question: "What are the building blocks of react apps ?",
    answer: "Components",
  },
  {
    id: 8832,
    question:
      "What's the name of the syntaxe we use to describe a ui in React ?",
    answer: "JSX",
  },

  {
    id: 1297,
    question: "How to pass data from parent to child components ?",
    answer: "Props",
  },

  {
    id: 9103,
    question: "How to give components memory ?",
    answer: "useState hook",
  },
  {
    id: 2002,
    question:
      "What do we call an input element that is completly synchronised with state ?",
    answer: "Controlled element",
  },
];

export default function FlashCards() {
  const [selectedid, setselectedid] = useState(null);
  function handleClick(id) {
    setselectedid(id !== selectedid ? id : null);
  }
  return (
    <div>
      {Cards.map((ele) => (
        <div
          onClick={() => handleClick(ele.id)}
          className={`box ${ele.id === selectedid ? "answer" : ""}`}
        >
          <p>{ele.id === selectedid ? ele.answer : ele.question}</p>
        </div>
      ))}
    </div>
  );
}
