let searchbox = document.getElementById("searchbox");
let btn = document.getElementById("btn")
let result = document.getElementById("result")
btn.addEventListener("click", function () {
    let user = searchbox.value;

    let reply = botmsg(user);


    result.textContent = reply;


});

function botmsg(msg) {
    msg = msg.toLowerCase();
    if (msg.includes("hi")) 
        return "hello";
    

    if (msg.includes("hello")) 
        return "Welcome to bot ";
    
    if (msg.includes("what you do")) 
        return "Here to help you";
    
    if (msg.includes("what is you name")) 
        return "My name is bot";
    
    if (msg.includes("you help us")) 
        return "You got it ";
     
    return "cant understand"
    
}

