// The `use server` directive indicates that this code will be executed on the server.
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting communities to users based on their past activity.
 *
 * The flow uses a language model to analyze a user's past activity and interests, then suggests communities
 * that the user might be interested in joining.
 *
 * @interface SuggestCommunitiesInput - The input type for the suggestCommunities function.
 * @interface SuggestCommunitiesOutput - The output type for the suggestCommunities function.
 * @function suggestCommunities - The main function that triggers the community suggestion flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';


const SuggestCommunitiesInputSchema = z.object({
  userActivity: z
    .string()
    .describe(
      'A description of the user activity and interests on the platform.'
    ),
  availableCommunities: z.array(z.string()).describe('A list of available community names on the platform.'),
});

export type SuggestCommunitiesInput = z.infer<typeof SuggestCommunitiesInputSchema>;

const SuggestCommunitiesOutputSchema = z.object({
  suggestedCommunities: z
    .array(z.string())
    .describe(
      'A list of community names that the user might be interested in joining.'
    ),
});

export type SuggestCommunitiesOutput = z.infer<typeof SuggestCommunitiesOutputSchema>;

export async function suggestCommunities(input: SuggestCommunitiesInput): Promise<SuggestCommunitiesOutput> {
  return suggestCommunitiesFlow(input);
}

const suggestCommunitiesPrompt = ai.definePrompt({
  name: 'suggestCommunitiesPrompt',
  input: {schema: SuggestCommunitiesInputSchema},
  output: {schema: SuggestCommunitiesOutputSchema},
  prompt: `You are a community suggestion expert for the WalPal platform in Sri Lanka. WalPal is a social media platform similar to Reddit.

  Given a description of a user's past activity and interests, and a list of available communities, suggest a list of communities that the user might be interested in joining.

  User Activity: {{{userActivity}}}
  Available Communities: {{#each availableCommunities}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Please only suggest communities that are included in the Available Communities list. DO NOT suggest communities that are not in the list.
  `, 
});

const suggestCommunitiesFlow = ai.defineFlow(
  {
    name: 'suggestCommunitiesFlow',
    inputSchema: SuggestCommunitiesInputSchema,
    outputSchema: SuggestCommunitiesOutputSchema,
  },
  async input => {
    const {output} = await suggestCommunitiesPrompt(input);
    return output!;
  }
);

