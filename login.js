

const  loginButton = document.getElementById("login");
loginButton.addEventListener("click", function(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const saveduser= localStorage.getItem("saveduser");
    const savedpass= localStorage.getItem("savedpass");
    if (user === saveduser && pass=== savedpass){
        localStorage.setItem("loggedIn","true");

        window.location.href ="./local.html";
    }else{
        document.getElementById("error").innerHTML= "incorect username or password";
    }
})