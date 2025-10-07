import React, { useState } from "react";
import "./index.css";

const VowelWordCount = () => {
  const [text, setText] = useState("");

  const countVowels = (text) => {
    const vowels = text.match(/[aeiou]/gi);
    return vowels ? vowels.length : 0;
  };

  const countWords = (text) => {
    const trimmed = text.trim();
    if (trimmed === "") return 0;
    const words = trimmed.split(/\s+/);
    return words.length;
  };

  return (
    <div className="container">
      <h1>✨ Vowel & Word Counter</h1>

      <textarea
        id="textInput"
        placeholder="Type or paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoFocus
      ></textarea>

      <div className="results">
        <div className="result-card">
          <div className="result-label">Vowels</div>
          <div className="result-value">{countVowels(text)}</div>
        </div>
        <div className="result-card">
          <div className="result-label">Words</div>
          <div className="result-value">{countWords(text)}</div>
        </div>
      </div>

      <div className="info">
        Vowels: A, E, I, O, U (case-insensitive) | Words: Separated by spaces
      </div>
    </div>
  );
};

export default VowelWordCount;
