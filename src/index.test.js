const {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} = require("./index.js");

test("checks string into capitalize", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("checks reverse input string", () => {
  expect(reverseString("hello")).toBe("olleh");
});

describe("Calculator Operations", () => {
  test("adds 1 + 2 to equal 3", () => {
    expect(calculator(1, 2, "add")).toBe(3);
  });
  test("subtract 2 -1 to equal 1", () => {
    expect(calculator(5, 3, "subtract")).toBe(2);
  });
  test("multiplies two numbers", () => {
    expect(calculator(5, 2, "multiply")).toBe(10);
  });
  test("divides two numbers", () => {
    expect(calculator(10, 2, "divide")).toBe(5);
  });
  test("handles division by zero", () => {
    expect(calculator(6, 0, "divide")).toBe("Error, Cannot divide by zero");
  });
  test("returns error for unknown operations", () => {
    expect(calculator(2, 2, "random")).toBe("Error, Invalid operation");
  });
});

describe("Uses Ceasar", () => {
  test("ceasar chipher lowercase", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });
  test("ceasar chipher with upperCase", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });
  test("ceasar chipher with punctuatoins", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});

test("returns an object with min, max, average, length", () => {
  expect(analyzeArray([1, 2, 3, 4])).toEqual({
    average: 2.5,
    min: 1,
    max: 4,
    length: 4,
  });
});
