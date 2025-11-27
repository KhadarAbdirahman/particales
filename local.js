
// localStorage.setItem("username" , "ahmed");
// let name = localStorage.getItem("username");
// console.log(name);



// document.body.classList.add('dark-mode')

// toggleButton.addEventListener("click", function(){
//     document.body.classList.toggle("dark-mode")
// })
// const toggleButton = document.getElementById("toggleButton");
// if(localStorage.getItem("dark-mode") === 'enabled'){
// document.body.classList.add("dark-mode");}

// toggleButton.addEventListener("click",
//     function(){
//         document.body.classList.toggle("dark-mode");
// if(document.body.classList.contains("dark-mode")){

//     localStorage.setItem("dar-kmode" , 'enabled');

// }else{
//     localStorage.setItem("dark-mode" ,"disabled");
// }
// })

// if (localStorage.getItem("loggedIn")!=="true"){
//     window.location.href="./login.html";
//     document.getElementById("logout").addEventListener("click" ,function(){
//         localStorage.removeItem("loggedIn");
//         window.location.href="./login.html"
//     })
// };

const toggleButton = document.getElementById("toggleButton");


if (localStorage.getItem("dark-mode") === 'enabled') {
    document.body.classList.add("dark-mode");
}


toggleButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("dark-mode", "enabled");
    } else {
        localStorage.setItem("dark-mode", "disabled");
    }
});


if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "./login.html";
}


document.getElementById("logout").addEventListener("click", function () {
    localStorage.removeItem("loggedIn");
    window.location.href = "./login.html";
});
