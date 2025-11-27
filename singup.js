
const  singupButton = document.getElementById("singup");
singupButton.addEventListener("click", function(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    if(user ==="" || pass === ""){
        alert("please fill all fileds")
        return;
    }
    localStorage.setItem("saveduser",user)
    localStorage.setItem("savedpass",pass)
    alert("singup seccefully go to loging oage")
    window.location.href= "./login.html";
})