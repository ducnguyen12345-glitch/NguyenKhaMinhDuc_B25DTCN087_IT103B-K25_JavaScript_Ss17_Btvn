const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const btnSave = document.getElementById("save");
const btnDelete = document.getElementById("delete");
const displayInfo = document.getElementById("displayInfo");

btnSave.addEventListener("click", () => {
    const name = nameInput.value;
    const age = ageInput.value;

    let user = {
        name: name,
        age: age
    };

    localStorage.setItem("myProfile", JSON.stringify(user));
    displayInfo.innerText = `Tên ${user.name} | Tuổi: ${user.age} `;
});

btnDelete.addEventListener("click", () => {
    localStorage.removeItem("myProfile"); // xóa key myProfile
    displayInfo.innerText = "Chưa có thông tin cá nhân"; // hiển thị lại thông báo
});

let data = localStorage.getItem("myProfile");

if(data === null) {
    displayInfo.innerText = "Chưa có thông tin";
}else{
    let object = JSON.parse(data);
    displayInfo.innerText = `Tên ${object.name} | Tuổi: ${object.age} `;
}