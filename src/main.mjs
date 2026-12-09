import { add } from "./addition.mjs";

const form = document.querySelector("#addition-form");
const firstNumber = document.querySelector("#first-number");
const secondNumber = document.querySelector("#second-number");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = String(add(Number(firstNumber.value), Number(secondNumber.value)));
});
