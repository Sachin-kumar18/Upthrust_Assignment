const Groq = require("groq-sdk");
const { config } = require("../config");

const groq = new Groq({
  apiKey: config.API_KEY,
});

async function generateShortAIResponse(prompt) {
  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.1-8b-instant",
    max_tokens: 60,
  });

  return response.choices?.[0]?.message?.content?.trim() || "";
}

async function generateContextualAIResponse(
  userPrompt,
  action,
  apiData,
  hasError = false
) {
  let contextualPrompt;

  if (hasError) {
    switch (action) {
      case "weather":
        contextualPrompt = `The user asked: "${userPrompt}". There was an issue getting weather data. Write a brief, friendly message acknowledging this and suggesting they try again later. Keep it under 40 words.`;
        break;

      case "github":
        contextualPrompt = `The user asked: "${userPrompt}". There was an issue getting GitHub data. Write a brief, friendly message acknowledging this and suggesting they try again later. Keep it under 40 words.`;
        break;

      case "news":
        contextualPrompt = `The user asked: "${userPrompt}". There was an issue getting current news. Write a brief, friendly message acknowledging this and suggesting they try again later. Keep it under 40 words.`;
        break;

      default:
        contextualPrompt = `There was an issue getting the requested data. Please try again later.`;
    }
  } else {
    switch (action) {
      case "weather":
        contextualPrompt = `The user asked: "${userPrompt}". The current weather is: ${apiData}. Write a short, engaging response that incorporates the weather information. Keep it under 50 words and make it tweet-worthy if requested.`;
        break;

      case "github":
        contextualPrompt = `The user asked: "${userPrompt}". Here are trending GitHub repositories: ${apiData}. Write a short, engaging response about these repos. Keep it under 50 words.`;
        break;

      case "news":
        contextualPrompt = `The user asked: "${userPrompt}". Here are current headlines: ${apiData}. Write a short, engaging response about the news. Keep it under 50 words.`;
        break;

      default:
        contextualPrompt = userPrompt;
    }
  }

  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content:
          "You are a helpful assistant that creates engaging, concise responses. Be creative and match the tone requested by the user. If there are technical issues, be understanding and encouraging.",
      },
      {
        role: "user",
        content: contextualPrompt,
      },
    ],
    model: "llama-3.1-8b-instant",
    max_tokens: 60,
    temperature: 0.7,
  });

  return response.choices?.[0]?.message?.content?.trim() || "";
}

module.exports = {
  generateShortAIResponse,
  generateContextualAIResponse,
};
