import { getChatbotSystemPrompt } from "./chatbotContext";

/**
 * Call backend /api/chat proxy (backed by Groq) to get a chat completion using Llama 3.1.
 * @param {Array} chatHistory - Array of previous chat messages: [{ role: 'user' | 'assistant', content: string }]
 * @returns {Promise<Object>} The message object from the model, or an error/fallback message.
 */
export async function askUni(chatHistory, productsData = [], projectsData = [], servicesData = []) {
  // Cap history to the last 6 messages (3 back-and-forth turns) to save tokens
  const cappedHistory = chatHistory.slice(-6);

  // Compile prompt context dynamically based on matching keywords in recent history
  const systemPrompt = getChatbotSystemPrompt(cappedHistory, productsData, projectsData, servicesData);

  // Combine system prompt with capped conversation history
  const messages = [
    { role: "system", content: systemPrompt },
    ...cappedHistory
  ];

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        messages: messages,
        temperature: 0.6,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Chat API Error:", response.status, errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    
    if (result && result.choices && result.choices[0] && result.choices[0].message) {
      return result.choices[0].message;
    } else {
      throw new Error("Invalid response format from chat endpoint.");
    }
  } catch (error) {
    console.error("Failed to fetch chat completion:", error);
    return {
      role: "assistant",
      content: "I apologize, but I am having trouble connecting to my service at the moment. Please try sending your message again, or reach out to us directly at info@unisoftworld.co.in or connect with us through WhatsApp or a Call/Text at +91 79820 63116."
    };
  }
}
