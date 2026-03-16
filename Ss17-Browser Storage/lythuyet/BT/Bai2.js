const p = document.getElementsByTagName("p")[0];


let count = localStorage.getItem("visitCount");

if(count === undefined){
    count = 1;
}else{
    count = +count + 1;
}

localStorage.setItem("visitCount", count);

p.innerText = `Bạn đã truy cập trang này ${count} lần`