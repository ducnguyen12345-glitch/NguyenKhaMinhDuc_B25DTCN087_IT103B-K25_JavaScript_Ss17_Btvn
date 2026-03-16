const inputName = document.getElementsByTagName("input")[0];
const btnSaveName = document.getElementsByTagName("button")[0];
const display = document.getElementsByTagName("h2")[0];

btnSaveName.addEventListener("click", () => {
    let valueInput = inputName.value;
    localStorage.setItem("userName", valueInput);
    let name = localStorage.getItem("userName")
    display.innerText = `Chào ${name}!`

});


