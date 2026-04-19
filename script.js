let display = document.getElementById("display");
let current = "";
let buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let value = button.innerText;

    if (value === "ln") {
      if (current === "") return;
      current = Math.log(parseFloat(current));
      display.innerText = current;
    } else if (value === "log") {
      if (current === "") return;
      current = Math.log10(parseFloat(current));
      display.innerText = current;
    } else if (value === "x²") {
      if (current === "") return;

      current = Math.pow(Number(current), 2);
      display.innerText = current;
    } else if (value === "n!") {
      if (current === "") return;

      let num = eval(current);

      if (!Number.isInteger(num) || num < 0) {
        display.innerText = "خطأ";
        current = "";
        return;
      }

      let result = 1;
      for (let i = 1; i <= num; i++) {
        result *= i;
      }

      current = result.toString();
      display.innerText = current;
    } else if (value === "xʸ") {
      if (current === "") return;

      current += "**";
      display.innerText = current;
    } else if (value === "10ˣ") {
      if (current === "") return;

      let num = Number(current);

      current = Math.pow(10, num).toString();
      display.innerText = current;
    } else if (value === "|x|") {
      if (current === "") return;
      current = Math.abs(eval(current));
      display.innerText = current;
    } else if (value === "²√x") {
      if (current === "") return;

      let num = eval(current);

      if (num < 0) {
        display.innerText = "خطأ";
        current = "";
        return;
      }

      current = Math.sqrt(num).toString();
      display.innerText = current;
    } else if (value === "1/x") {
      if (current === "") return;

      let num = eval(current);

      current = (1 / num).toString();
      display.innerText = current;
    } else if (value === "+/-") {
      if (current === "") return;

      let num = eval(current);

      current = (-num).toString();
      display.innerText = current;
    } else if (value === "exp") {
      if (current === "") return;
      current = Math.exp(parseFloat(current));
      display.innerText = current;
      return;
    } else if (value === "e") {
      current = Math.E;
      display.innerText = current;
    } else if (value === "π") {
      current = Math.PI;
      display.innerText = current;
    } else if (value === "C") {
      current = "";
      display.innerText = "0";
    } else if (value === "⌫") {
      current = current.slice(0, -1);
      display.innerText = current || "0";
    } else if (value === "=") {
      let lastChar = current.slice(-1);

      if ("+-*/%".includes(lastChar)) {
        display.innerText = "خطأ";
        return;
      }

      let result = eval(current);

      if (isNaN(result)) {
        display.innerText = "خطأ";
        current = "";
      } else {
        current = result.toString();
        display.innerText = current;
      }
    } else if (value === "mod") {
      current = "%";
      display.innerText = current;
    } else {
      if (value === "×") value = "*";
      if (value === "÷") value = "/";

      let lastChar = current.slice(-1);

      if ("+-*/%".includes(lastChar) && "+-*/%".includes(value)) {
        return;
      }

      current += value;
      display.innerText = current;
    }
  });
});
