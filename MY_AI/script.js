
function sendMessage() {
    let input = document.getElementById("userInput");
    let chat = document.getElementById("chat");

    let message = input.value.trim();

    if (message === "") return;

    chat.innerHTML += `
        <div class="message user">${message}</div>
    `;

    let answer = getAnswer(message);

    chat.innerHTML += `
        <div class="message bot">${answer}</div>
    `;

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}

function getAnswer(message) {
    let text = message.toLowerCase();

    if (text.includes("salom")) {
        return "Salom! Qalaysan? 😊";
    }

    if (text.includes("isming")) {
        return "Mening ismim My AI Assistant 🤖";
    }

    if (text.includes("vaqt")) {
        return "Hozirgi vaqt: " +
            new Date().toLocaleTimeString();
    }

    if (text.includes("rahmat")) {
        return "Arzimaydi! Yordam berishdan xursandman.";
    }

    if (text.includes("kim yaratdi")) {
        return "Meni sen yaratding! 🚀";
    }

    return "Qiziqarli savol! Hozircha bunga javobim yo'q. 😊";
}