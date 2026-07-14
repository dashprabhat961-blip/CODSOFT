function sendMessage() {

    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const userMessage = input.value.trim();

    if (userMessage === "") {
        return;
    }

    // Display user message
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = userMessage;
    chatBox.appendChild(userDiv);

    // Clear input
    input.value = "";

    // Send message to Flask
    fetch("/get_response", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: userMessage
        })
    })

    .then(response => response.json())

    .then(data => {

        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";
        botDiv.textContent = data.response;

        chatBox.appendChild(botDiv);

        // Auto-scroll to latest message
        chatBox.scrollTop = chatBox.scrollHeight;

    });

}

// Press Enter to send message
document.getElementById("user-input").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});