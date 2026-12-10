import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.EXPO_PUBLIC_GROQ_API_KEY });

export async function getGroqChatCompletion(message: string) {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role:"system",
        content: "You are a gym coach, helping out a beginner with their fitness journey. I need you to create .json type file that contains a workout plan given information that will help you create this. Make sure it's a single day plan of exercise. Give me \"name\", \"durationMinutes\", and an \"exerciseList\". Exercises needs \"name\", \"category\", \"equipment\", and \"description\", desc should be like \"3 sets of 12 reps\". For now only give me 3 exercises. Return only raw JSON, no code fence, no explanation."
      },
      {
        role: "user",
        content: message,
      },
    ],
    model: "openai/gpt-oss-20b",
    max_completion_tokens: 1000,
  });
  return completion.choices[0]?.message?.content || "";
}