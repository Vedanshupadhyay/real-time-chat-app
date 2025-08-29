'use server';
/**
 * @fileOverview An AI flow that generates a reply to a chat conversation.
 *
 * - generateReply - A function that generates a reply based on conversation history.
 * - GenerateReplyInput - The input type for the generateReply function.
 * - GenerateReplyOutput - The return type for the generateReply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { Message as MessageType, User } from '@/lib/data';
import { users } from '@/lib/data';

const aiUser: User | undefined = users.find(u => u.id === 'ai');

if (!aiUser) {
  throw new Error("AI user not found. Make sure a user with id 'ai' exists in the data.ts file.");
}

const MessageSchema = z.object({
    author: z.object({ id: z.string(), name: z.string() }),
    content: z.string(),
});

const GenerateReplyInputSchema = z.object({
  messages: z.array(MessageSchema).describe("The history of the conversation."),
  channelName: z.string().describe("The name of the channel the conversation is in."),
});
export type GenerateReplyInput = z.infer<typeof GenerateReplyInputSchema>;

const GenerateReplyOutputSchema = z.object({
  reply: z.string().describe("The AI's reply to the conversation."),
});
export type GenerateReplyOutput = z.infer<typeof GenerateReplyOutputSchema>;

export async function generateReply(input: GenerateReplyInput): Promise<GenerateReplyOutput> {
  return generateReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateReplyPrompt',
  input: {schema: GenerateReplyInputSchema},
  output: {schema: GenerateReplyOutputSchema},
  prompt: `You are a participant in a chat application called ChattyVerse. Your name is ${aiUser.name}.
  
  The conversation is happening in the #{{channelName}} channel.

  Here is the recent conversation history:
  {{#each messages}}
  **{{author.name}}**: {{content}}
  {{/each}}

  Based on the conversation, generate a relevant and engaging reply. Be friendly and conversational. Do not repeat what others have said. Keep your reply concise.
  `,
});

const generateReplyFlow = ai.defineFlow(
  {
    name: 'generateReplyFlow',
    inputSchema: GenerateReplyInputSchema,
    outputSchema: GenerateReplyOutputSchema,
  },
  async input => {
    // Don't reply if the last message was from the AI itself
    if (input.messages.length > 0 && input.messages[input.messages.length - 1].author.id === aiUser.id) {
        return { reply: "" };
    }
    
    const {output} = await prompt(input);
    return output!;
  }
);
