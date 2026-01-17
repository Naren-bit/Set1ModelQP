import React, { useState } from 'react';
import './App.css';

const Calculator = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const handleNum1Change = (e) => setNum1(e.target.value);
  const handleNum2Change = (e) => setNum2(e.target.value);

  const getValues = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    return { a, b };
  };

  const add = () => {
    const { a, b } = getValues();
    setResult(`Result: ${a + b}`);
  };

  const subtract = () => {
    const { a, b } = getValues();
    setResult(`Result: ${a - b}`);
  };

  const multiply = () => {
    const { a, b } = getValues();
    setResult(`Result: ${a * b}`);
  };

  const divide = () => {
    const { a, b } = getValues();
    if (b === 0) {
      setResult('Error: Division by zero');
    } else {
      setResult(`Result: ${a / b}`);
    }
  };

  // Special Expression: (a + b) / (a - b) * (a + b)
  const calculateSpecial = () => {
    const { a, b } = getValues();
    const denominator = a - b;
    if (denominator === 0) {
      setResult('Error: Denominator (a-b) is zero');
    } else {
      const res = ((a + b) / denominator) * (a + b);
      setResult(`Special Result: ${res}`);
    }
  };

  // MoD_Sum_square: Sum of squares of digits of the first number
  const modSumSquare = () => {
    if (!num1) {
      setResult('Please enter a number in the first box');
      return;
    }
    // Remove non-digits if any (though type usually handles it)
    const digits = num1.toString().replace(/\D/g, '').split('');
    let sum = 0;
    digits.forEach(d => {
      const n = parseInt(d);
      sum += n * n;
    });
    setResult(`MoD Sum Square: ${sum}`);
  };

  // Even_ODD: Check if first number is Odd or Even
  const checkEvenOdd = () => {
    if (!num1) {
      setResult('Please enter a number in the first box');
      return;
    }
    const val = parseInt(num1);
    if (isNaN(val)) {
      setResult('Invalid number');
    } else {
      setResult(`Number is ${val % 2 === 0 ? 'Even' : 'Odd'}`);
    }
  };

  return (
    <div className="calculator-container">
      <h2>Question 1: React Calculator</h2>
      
      <div className="input-group">
        <label>Input a:</label>
        <input 
          type="number" 
          value={num1} 
          onChange={handleNum1Change} 
          placeholder="Enter number a"
        />
      </div>

      <div className="input-group">
        <label>Input b (textbox-15):</label>
        <input 
          type="number" 
          value={num2} 
          onChange={handleNum2Change} 
          placeholder="Enter number b"
        />
      </div>

      <div className="button-group">
        <h3>Basic Operations</h3>
        <button onClick={add}>Add (+)</button>
        <button onClick={subtract}>Subtract (-)</button>
        <button onClick={multiply}>Multiply (*)</button>
        <button onClick={divide}>Divide (/)</button>
      </div>

      <div className="button-group">
        <h3>Advanced Features</h3>
        <button onClick={calculateSpecial} className="special-btn">
          (a+b)/(a-b)*(a+b)
        </button>
        <button onClick={modSumSquare}>MoD_Sum_square</button>
        <button onClick={checkEvenOdd}>Even_ODD</button>
      </div>

      {result !== null && (
        <div className="result-display">
          <h3>{result}</h3>
        </div>
      )}
    </div>
  );
};

export default Calculator;
