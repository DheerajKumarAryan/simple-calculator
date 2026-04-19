let display = document.getElementById("display").value;

function appendValue(value) {
  display += value;
};

function clearDisplay() {
    display = "";
}

   function calculate() {
  try {
    display = eval(display);
  } catch {
    display = "Error";
  }
}