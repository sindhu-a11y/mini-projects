import React, { useState } from "react";

function Converter() {
  const [mode, setMode] = useState("cgpaToPercentage");
  const [numSems, setNumSems] = useState(1);
  const [cgpas, setCgpas] = useState([""]);
  const [percentage, setPercentage] = useState("");
  const [result, setResult] = useState("");

  const handleModeChange = (e) => {
    setMode(e.target.value);
    setCgpas([""]);
    setPercentage("");
    setResult("");
    setNumSems(1);
  };

  const handleSemChange = (e) => {
    const value = parseInt(e.target.value);
    setNumSems(value);
    setCgpas(Array(value).fill(""));
    setResult("");
  };

  const handleCgpaChange = (index, value) => {
    const updated = [...cgpas];
    updated[index] = value;
    setCgpas(updated);
  };

  const calculate = () => {
    if (mode === "cgpaToPercentage") {
      const validCgpas = cgpas.map(parseFloat).filter((val) => !isNaN(val) && val >= 0 && val <= 10);
      if (validCgpas.length !== cgpas.length) {
        alert("Please enter valid CGPA values (0 to 10)");
        return;
      }
      const avgCgpa = validCgpas.reduce((sum, c) => sum + c, 0) / validCgpas.length;
      const percent = avgCgpa * 9.5;
      setResult(`Average CGPA: ${avgCgpa.toFixed(2)} | Percentage: ${percent.toFixed(2)}%`);
    } else {
      const val = parseFloat(percentage);
      if (isNaN(val) || val < 0 || val > 100) {
        alert("Enter a valid percentage (0 - 100)");
        return;
      }
      const cgpa = val / 9.5;
      setResult(`Equivalent CGPA: ${cgpa.toFixed(2)} / 10`);
    }
  };

  return (
    <div className="converter-box">
      <div className="toggle">
        <label>
          <input
            type="radio"
            value="cgpaToPercentage"
            checked={mode === "cgpaToPercentage"}
            onChange={handleModeChange}
          />
          CGPA → Percentage
        </label>
        <label>
          <input
            type="radio"
            value="percentageToCgpa"
            checked={mode === "percentageToCgpa"}
            onChange={handleModeChange}
          />
          Percentage → CGPA
        </label>
      </div>

      {mode === "cgpaToPercentage" && (
        <>
          <label>Number of Semesters:</label>
          <input
            type="number"
            min="1"
            value={numSems}
            onChange={handleSemChange}
          />
          {cgpas.map((val, idx) => (
            <input
              key={idx}
              type="number"
              step="0.01"
              placeholder={`Semester ${idx + 1} CGPA`}
              value={val}
              onChange={(e) => handleCgpaChange(idx, e.target.value)}
            />
          ))}
        </>
      )}

      {mode === "percentageToCgpa" && (
        <>
          <label>Enter Percentage:</label>
          <input
            type="number"
            step="0.01"
            value={percentage}
            placeholder="e.g. 85.5"
            onChange={(e) => setPercentage(e.target.value)}
          />
        </>
      )}

      <button onClick={calculate}>Calculate</button>

      {result && <div className="result">{result}</div>}
    </div>
  );
}

export default Converter;
