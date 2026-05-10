/**
 * Real chat response system using n8n webhook
 */

const sessionId =
  localStorage.getItem("chatSession") ||
  crypto.randomUUID();

localStorage.setItem("chatSession", sessionId);

export async function sendChatMessage(message) {
  const res = await fetch("http://localhost:5678/webhook/chatbot", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message,
      sessionId
    })
  });

  const data = await res.json();

  return data.reply || data.message || "No reply received.";
}