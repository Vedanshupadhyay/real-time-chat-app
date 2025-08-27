// This file uses server-side code.
'use server';

/**
 * @fileOverview Provides channel suggestions based on user interests.
 *
 * - suggestChannel - A function that suggests relevant channels based on user interests.
 * - SuggestChannelInput - The input type for the suggestChannel function.
 * - SuggestChannelOutput - The return type for the suggestChannel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestChannelInputSchema = z.object({
  interests: z
    .string()
    .describe('A comma separated list of user interests and preferences.'),
});
export type SuggestChannelInput = z.infer<typeof SuggestChannelInputSchema>;

const SuggestChannelOutputSchema = z.object({
  channels: z
    .array(z.string())
    .describe('An array of suggested channel names based on the user interests.'),
});
export type SuggestChannelOutput = z.infer<typeof SuggestChannelOutputSchema>;

export async function suggestChannel(input: SuggestChannelInput): Promise<SuggestChannelOutput> {
  return suggestChannelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestChannelPrompt',
  input: {schema: SuggestChannelInputSchema},
  output: {schema: SuggestChannelOutputSchema},
  prompt: `You are an expert in recommending chat channels based on user interests.

  Given the following user interests:
  {{interests}}

  Suggest a list of relevant and engaging chat channel names that align with these interests. Return no more than 5 channel names.
  The channel names should be creative and appealing to users interested in these topics.
  Return a JSON array of strings.
  `,
});

const suggestChannelFlow = ai.defineFlow(
  {
    name: 'suggestChannelFlow',
    inputSchema: SuggestChannelInputSchema,
    outputSchema: SuggestChannelOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
