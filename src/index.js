function capitalize(input) {
  return input.charAt(0).toUpperCase() + input.slice(1);
}

function reverseString(input) {
  return input.split("").reverse().join("");
}

function calculator(a, b, operation) {
  switch (operation) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "divide":
      if (b === 0) return "Error, Cannot divide by zero";
      return a / b;
    case "multiply":
      return a * b;
    default:
      return "Error, Invalid operation";
  }
}

function caesarCipher(str, shift) {
  return str
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + shift) % 26) + 65);
      }

      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + shift) % 26) + 97);
      }

      return char;
    })
    .join("");
}

function analyzeArray(arr) {
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const average = arr.reduce((sum, num) => sum + num, 0) / arr.length;
  const length = arr.length;

  return { average: average, min: min, max: max, length: length };
}

module.exports = {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
};
