// components/TextAnalyzer.tsx
import React, { useState, useMemo } from "react";
import LetterFrequencyChart from "./LetterFrequencyChart";

const TextAnalyzer: React.FC = () => {
  const [text, setText] = useState<string>("");
  const [maxChars, setMaxChars] = useState<number>(500);
  const [includeSpaces, setIncludeSpaces] = useState<boolean>(true);

  const trimmedText = text.trim();
  const numCharacters = includeSpaces ? text.length : text.replace(/\s/g, "").length;
  const numWords = trimmedText ? trimmedText.split(/\s+/).length : 0;
  const numSentences = trimmedText
    ? trimmedText.split(/[.!?]+/).filter(Boolean).length
    : 0;

  const letterStats = useMemo(() => {
    const freqMap: { [key: string]: number } = {};
    let totalLetters = 0;

    for (const char of text.toLowerCase()) {
      if (/[a-z]/.test(char)) {
        freqMap[char] = (freqMap[char] || 0) + 1;
        totalLetters++;
      }
    }

    return Object.keys(freqMap)
      .sort((a, b) => a.localeCompare(b))
      .map((letter) => ({
        letter: letter.toUpperCase(),
        count: freqMap[letter],
        percentage: parseFloat(((freqMap[letter] / totalLetters) * 100).toFixed(2)),
      }));
  }, [text]);

  return (
    <section className="w-full max-w-[1440px] px-2 md:px-8 py-16 space-y-8 flex flex-col items-center justify-center mx-auto">
      <div className="w-full max-w-3xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
        <label className="text-sm">
          Max Characters:{" "}
          <input
            type="number"
            min={1}
            value={maxChars}
            onChange={(e) => setMaxChars(Number(e.target.value))}
            className="w-20 px-2 py-1 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none"
          />
        </label>

        <label className="flex items-center text-sm gap-2">
          <input
            type="checkbox"
            checked={includeSpaces}
            onChange={() => setIncludeSpaces(!includeSpaces)}
            className="form-checkbox accent-blue-500"
          />
          {" "}
          Include spaces in character count
        </label>

        <span className="text-sm text-gray-400">
          Characters: {numCharacters} / {maxChars}
        </span>
      </div>

      <textarea
        value={text}
        onChange={(e) =>
          e.target.value.length <= maxChars ? setText(e.target.value) : null
        }
        placeholder="Type or paste your paragraph here..."
        className="w-full max-w-3xl h-60 p-4 rounded-lg text-white bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none mb-6"
      />

      <section className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mb-10">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h2 className="text-xl font-semibold">Characters</h2>
          <p className="text-blue-400 text-2xl">{numCharacters}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h2 className="text-xl font-semibold">Words</h2>
          <p className="text-green-400 text-2xl">{numWords}</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h2 className="text-xl font-semibold">Sentences</h2>
          <p className="text-yellow-400 text-2xl">{numSentences}</p>
        </div>
      </section>

      <LetterFrequencyChart data={letterStats} />
    </section>
  );
};

export default TextAnalyzer;
