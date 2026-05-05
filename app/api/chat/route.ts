import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

// This is a mock implementation that returns a stream of text
// If you have an OPENAI_API_KEY, it will use the real OpenAI API.
// Otherwise, it will provide a friendly "Tom" response.

export async function POST(req: Request) {
  const { messages } = await req.json();

  if (!process.env.OPENROUTER_API_KEY) {
    // Return a mock stream for demonstration if no API key is present
    return new Response(
      new ReadableStream({
        async start(controller) {
          const lastMessage = messages[messages.length - 1].content.toLowerCase();
          let response = "Hi! I'm Tom, your friendly AI assistant. How can I help you today?";
          
          if (lastMessage.includes("who are you")) {
            response = "I'm Tom, a premium AI agent designed to help you with your daily tasks and answer your questions with style!";
          } else if (lastMessage.includes("help")) {
            response = "I can help you with coding, writing, or just having a chat. What's on your mind?";
          } else if (lastMessage.includes("tom")) {
            response = "That's me! Ready to assist you.";
          }

          const words = response.split(' ');
          for (const word of words) {
            controller.enqueue(new TextEncoder().encode(word + ' '));
            await new Promise(resolve => setTimeout(resolve, 50));
          }
          controller.close();
        }
      })
    );
  }

  const openai = createOpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
  });

  const result = streamText({
    model: openai('openai/gpt-4o'),
    system: 'You are Tom, a friendly, professional, and helpful AI assistant. You have a sleek and premium personality. You use clear language and provide insightful responses.',
    messages,
  });

  return result.toDataStreamResponse();
}
