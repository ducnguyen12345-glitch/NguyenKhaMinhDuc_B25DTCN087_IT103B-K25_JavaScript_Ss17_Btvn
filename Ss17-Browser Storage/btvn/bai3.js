const theme = document.getElementsByTagName("button")[0];

theme.addEventListener("click", () => {
    
    let theme = localStorage.getItem("theme");

    if(theme === "dark"){
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        localStorage.setItem("theme","light");
    }else{
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        localStorage.setItem("theme","dark");
    }

});