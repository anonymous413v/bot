let searchbox = document.getElementById("searchbox");
let btn = document.getElementById("btn")
let result = document.getElementById("result")

// --- Constants for Perplexity API ---
const PERPLEXITY_API_KEY = "XYZ";  // <--- replace with your key (not safe for frontend)
const PERPLEXITY_API_URL = "https://api.perplexity.ai/chat/completions";
// ------------------------------------

// Button event
btn.addEventListener("click", async function () {
    let user = searchbox.value.trim();
    if (!user) {
        result.textContent = "Please ask a question.";
        return;
    }

    result.textContent = "Bot is thinking...";

    let reply = await botmsg(user);
    result.textContent = reply;
});

// AI Reply Handler
async function botmsg(msg) {
    msg = msg.toLowerCase();

    // --- Hardcoded replies ---
    if (msg.includes("hi")) return "Hello there!";
    if (msg.includes("hello")) return "Welcome to the bot!";
    if (msg.includes("what you do")) return "I help by answering your questions.";
    if (msg.includes("what is your name")) return "My name is Bot.";
    if (msg.includes("you help us")) return "You got it!";

    // --- AI API request ---
    try {
        const response = await fetch(PERPLEXITY_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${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}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'llama-3-sonar-small-32k-online',
                messages: [
                    { role: "system", content: "You are a helpful and concise assistant." },
                    { role: "user", content: msg }
                ],
                max_tokens: 150
            })
        });

        if (!response.ok) {
            throw new Error(`API call failed with status: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content.trim();

    } catch (error) {
        console.error("Perplexity API Error:", error);
        return "I couldn't understand your question and the AI service failed. Try again.";
    }
}
