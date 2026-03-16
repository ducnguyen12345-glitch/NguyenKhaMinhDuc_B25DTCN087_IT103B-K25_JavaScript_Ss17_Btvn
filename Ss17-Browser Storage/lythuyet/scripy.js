localStorage.setItem("name", "Đạt bé bỏng");

// .getItem: Lấy value của key
let nameByLocal = localStorage.getItem("name");
console.log(nameByLocal);

// // .removeItem: Xóa theo key
// localStorage.removeItem("name");

// //.clear: Xóa hết
// localStorage.clear();

//Cách lưu giá trị là mảng hoặc object lên LocalStorage
let todos = [
    {id: 0, name: "chơi game", status: true},
    {id: 1, name: "Xem phim", status: false}
];

//Kiểu dữ liệu JSON
// JSON.stringify: chuyển mảng hoặc object về dạng JSON
localStorage.setItem("listTodos", JSON.stringify(todos));

// JSON.parse : chuyển JSON về kiểu dữ liệu mảng hoặc object
let data = JSON.parse(localStorage.getItem("listTodos"));
console.log(data);

