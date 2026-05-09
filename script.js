function sendMessage(){

    let input = document.getElementById("userInput");
    let message = input.value;

    let chatbox = document.getElementById("chatbox");

    chatbox.innerHTML += "<p><b>You:</b> " + message + "</p>";

    let reply = "";

    if(message.toLowerCase() == "hi"){
        reply = "Hello!";
    }
    else if(message.toLowerCase() == "how are you"){
        reply = "I am fine!";
    }
    else if(message.toLowerCase() == "bye"){
        reply = "Goodbye!";
    }
    else{
        reply = "I don't understand.";
    }

    chatbox.innerHTML += "<p><b>Bot:</b> " + reply + "</p>";

    input.value = "";
}