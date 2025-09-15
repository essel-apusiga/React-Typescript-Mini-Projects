import { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [error, seterror] = useState(false);
  const handleButtonClick = (value: string) => {
    if (value === "DEL") {
      setInput(prev => prev.slice(0, -1));
    } else if (value === "RESET") {
      setInput("");
    } else if (value === "=") {
      try {
        const evalResult = eval(input.replace(/×/g, "*").replace(/÷/g, "/"));
        setInput(evalResult.toString());
        seterror(false);
      } catch {
        setInput("Error");
        seterror(true);
      }
    } else {
      setInput(prev => prev + value);
    }
  };

  const buttonLayout = [
    ["7", "8", "9", "DEL"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "-"],
    [".", "0", "÷", "×"],
    ["RESET", "="],
  ];

  return (
    <section className="flex items-center justify-center min-h-screen ">
        <div className="w-full max-w-[400px] mx-auto mt-10 p-4 rounded-lg bg-gray-100 dark:bg-gray-800 shadow-lg">
      <div className="mb-4 p-4 rounded bg-white dark:bg-gray-900 text-right text-xl font-mono overflow-x-auto">
        <div className ={`text-gray-500 dark:text-gray-400 text-3xl ${error ? "!text-red-500" : ""} `}>{input || "0"}</div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {buttonLayout.flat().map((btn) => {
          let buttonClass = "";
          if (btn === "DEL") {
            buttonClass = "bg-gray-700 text-white";
          } else if (btn === "RESET") {
            buttonClass = "col-span-2 bg-gray-700 text-white";
          } else if (btn === "=") {
            buttonClass = "col-span-2 bg-red-800 text-white";
          } else {
            buttonClass = "bg-gray-300 text-black text-xl font-bold hover:bg-gray-400 transition-colors";
          }
          return (
            <button
              key={btn}
              onClick={() => handleButtonClick(btn)}
              className={`py-3 rounded text-lg font-semibold shadow ${buttonClass} cursor-pointer`}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
    </section>
  );
}
