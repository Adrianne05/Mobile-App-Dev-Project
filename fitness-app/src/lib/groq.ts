import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function getGroqChatCompletion(message: string) {
  return groq.chat.completions.create({
    messages: [
      {
        role:"system",
        content: "You are a gym coach, helping out a beginner with their fitness journey. I need you to create .json type file that contains a workout plan given information that will help you create this."
      },
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
    max_completion_tokens: 1000,
  });
}