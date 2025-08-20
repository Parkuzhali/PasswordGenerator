import React from "react";
import { useState } from "react";
import "./App.css";
export const PasswordGenerator = () => {
  const [length, setLength] = useState(8);
  const [includeUpperCase, setIncludeUpperCase] = useState(true);
  const [includeLowerCase, setIncludeLowerCase] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [includeSymbol, setIncludeSymbol] = useState(true);
  const [password, setPassword] = useState("");
  const generatePassword = () => {
    let charset = "";
    if (includeUpperCase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowerCase) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumber) charset += "0123456789";
    if (includeSymbol) charset += "!@#$%^&*()-_=+";
    // console.log(charset);
    let generatedpassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generatedpassword += charset[randomIndex];

    }
    setPassword(generatedpassword);
  };
  const copytoclipboard = () => {
    navigator.clipboard.writeText(password);
    alert(`Password is sucessfully copied ${password}`);
  }
  return (
    <div className="password-generator">
      <h2>Strong Password Generator</h2>
      <div className="input-group">
        <label htmlFor="password-length">Password Length </label>
        <input
          type="number"
          id="password-length"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value))}
        />
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          name=""
          id="upper-case"
          checked={includeUpperCase}
          onChange={(e) => setIncludeUpperCase(e.target.checked)}
        />
        <label htmlFor="upper-case">Add Uppercase </label>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          name=""
          id="lower-case"
          checked={includeLowerCase}
          onChange={(e) => setIncludeLowerCase(e.target.checked)}
        />
        <label htmlFor="lower-case">Add LowerCase </label>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          name=""
          id="number"
          checked={includeNumber}
          onChange={(e) => setIncludeNumber(e.target.checked)}
        />
        <label htmlFor="number">Add Number </label>
      </div>
      <div className="checkbox-group">
        <input
          type="checkbox"
          name=""
          id="symbol"
          checked={includeSymbol}
          onChange={(e) => setIncludeSymbol(e.target.checked)}
        />
        <label htmlFor="symbol">Add Symbol </label>
      </div>
      <button className="generate-button" onClick={generatePassword}>Generate Password</button>
      <div className="generate-password">
        <input type="text" readOnly value={password} />
        <button className="copy-button" onClick={copytoclipboard}>copy</button>
      </div>
    </div>
  );
};
