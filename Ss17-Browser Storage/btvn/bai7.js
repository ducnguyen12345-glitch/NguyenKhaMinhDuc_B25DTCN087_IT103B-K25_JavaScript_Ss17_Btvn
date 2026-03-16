const number = document.getElementById("number");
const btnPlus = document.getElementById("plus");
const btnMinus = document.getElementById("minus");
const btnReset = document.getElementById("reset");

const value = +localStorage.getItem("counterValue")
if (value === null) {
    value = 0;
}

btnPlus.addEventListener("click", () => {
    value++;
    number.innerText = value;
    localStorage.setItem("counterValue", value);
});

btnMinus.addEventListener("click", () => {
    value--;
    number.innerText = value;
    localStorage.setItem("counterValue", value);
});

btnReset.addEventListener("click", () => {
    value = 0;
    counter.innerText = value;
    localStorage.setItem("counterValue", value);
});

