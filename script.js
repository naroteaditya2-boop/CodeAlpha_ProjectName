const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const clearBtn = document.getElementById("clearChat");

// Add message to chat
function addMessage(sender, message) {

    const msg = document.createElement("div");
    msg.className = `message ${sender}`;

    const icon = sender === "user" ? "👤" : "🤖";
    const name = sender === "user" ? "You" : "GenZenix";

    msg.innerHTML = `
        <div class="icon">${icon}</div>

        <div class="text">
            <strong>${name}</strong>
            <p>${message}</p>
        </div>
    `;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Typing animation
function showTyping() {

    const typing = document.createElement("div");

    typing.className = "message bot";
    typing.id = "typing";

    typing.innerHTML = `
        <div class="icon">🤖</div>

        <div class="text">
            <strong>GenZenix</strong>

            <div class="typing">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Remove typing animation
function removeTyping() {

    const typing = document.getElementById("typing");

    if (typing) {
        typing.remove();
    }
}

// Send message
async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    addMessage("user", message);

    input.value = "";

    showTyping();

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        removeTyping();

        addMessage("bot", data.reply);

    }

    catch (error) {

        removeTyping();

        addMessage(
            "bot",
            "⚠️ Something went wrong. Please try again."
        );

        console.error(error);

    }

}

// Button click
sendBtn.addEventListener("click", sendMessage);

// Enter key
input.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        sendMessage();

    }

});

// Clear chat
clearBtn.addEventListener("click", () => {

    chatBox.innerHTML = `

    <div class="message bot">

        <div class="icon">🤖</div>

        <div class="text">

            <strong>GenZenix</strong>

            <p>
                Hello 👋<br><br>

                I am your FAQ Assistant.

                Ask me anything related to the internship.
            </p>

        </div>

    </div>

    `;

});