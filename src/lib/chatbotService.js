import { getChatbotSystemPrompt } from "./chatbotContext";

/**
 * Call Hugging Face Router endpoint to get a chat completion using Meta-Llama.
 * @param {Array} chatHistory - Array of previous chat messages: [{ role: 'user' | 'assistant', content: string }]
 * @returns {Promise<Object>} The message object from the model, or an error/fallback message.
 */
export async function askUni(chatHistory, productsData = [], projectsData = [], servicesData = []) {
  // Vite exposes environment variables prefixed with VITE_ to the client bundle
  const apiKey = import.meta.env.VITE_HF_TOKEN;

  if (!apiKey) {
    console.error("VITE_HF_TOKEN environment variable is not defined.");
    return {
      role: "assistant",
      content: "I'm sorry, I am currently experiencing configuration issues. Please contact our office at +91 79820 63116 for direct support."
    };
  }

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
    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "meta-llama/Llama-3.1-8B-Instruct:novita",
        messages: messages,
        temperature: 0.6,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Hugging Face API Error:", response.status, errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    
    if (result && result.choices && result.choices[0] && result.choices[0].message) {
      return result.choices[0].message;
    } else {
      throw new Error("Invalid response format from Hugging Face endpoint.");
    }
  } catch (error) {
    console.error("Failed to fetch chat completion from Hugging Face:", error);
    return {
      role: "assistant",
      content: "I apologize, but I am having trouble connecting to my service at the moment. Please try sending your message again, or reach out to us directly at info@unisoftworld.co.in or connect with us through WhatsApp or a Call/Text at +91 79820 63116."
    };
  }
}
