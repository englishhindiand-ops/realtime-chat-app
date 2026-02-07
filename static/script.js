var socket = io();
var user = "";
var room = "";

function startChat() {
    user = document.getElementById("username").value;
    if (user === "") {
        alert("Enter username");
        return;
    }
    room = user;

    socket.emit("join", { user: user, room: room });

    document.getElementById("login").style.display = "none";
    document.getElementById("chatSection").style.display = "block";
}

function sendMessage() {
    var msg = document.getElementById("message").value;
    if (msg === "") return;

    socket.emit("message", {
        user: user,
        msg: msg,
        room: room
    });

    document.getElementById("message").value = "";
}

socket.on("message", function(data) {
    var chatBox = document.getElementById("chatBox");

    if (typeof data === "string") {
        chatBox.innerHTML += `<div class="message bot">${data}</div>`;
    } else {
        var cls = data.user === user ? "user" : "bot";
        chatBox.innerHTML += `<div class="message ${cls}">${data.user}: ${data.msg}</div>`;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
});