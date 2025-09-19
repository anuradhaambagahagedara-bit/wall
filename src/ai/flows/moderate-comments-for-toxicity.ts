'use server';
/**
 * @fileOverview This file defines a Genkit flow for moderating comments for toxicity.
 *
 * - moderateComment - An exported function that takes a comment as input and returns moderation suggestions.
 * - ModerateCommentInput - The input type for the moderateComment function, containing the comment text.
 * - ModerateCommentOutput - The output type for the moderateComment function, providing a toxicity score and moderation suggestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateCommentInputSchema = z.object({
  comment: z.string().describe('The comment text to be moderated.'),
});
export type ModerateCommentInput = z.infer<typeof ModerateCommentInputSchema>;

const ModerateCommentOutputSchema = z.object({
  toxicityScore: z
    .number()
    .describe(
      'A score indicating the toxicity level of the comment (0-1, where 1 is highly toxic).'n    ),
  moderationSuggestions: z
    .string()
    .describe(
      'Suggestions for moderation actions, such as warning the user or removing the comment.'
    ),
});
export type ModerateCommentOutput = z.infer<typeof ModerateCommentOutputSchema>;

export async function moderateComment(input: ModerateCommentInput): Promise<ModerateCommentOutput> {
  return moderateCommentFlow(input);
}

const moderateCommentPrompt = ai.definePrompt({
  name: 'moderateCommentPrompt',
  input: {schema: ModerateCommentInputSchema},
  output: {schema: ModerateCommentOutputSchema},
  prompt: `You are a moderator assistant helping to identify and moderate toxic comments.

  Analyze the following comment and provide a toxicity score between 0 and 1 (where 1 is highly toxic).
  Also, provide suggestions for moderation actions based on the toxicity level.

  Comment: {{{comment}}}

  Toxicity Score: 
  Moderation Suggestions: `,
});

const moderateCommentFlow = ai.defineFlow(
  {
    name: 'moderateCommentFlow',
    inputSchema: ModerateCommentInputSchema,
    outputSchema: ModerateCommentOutputSchema,
  },
  async input => {
    const {output} = await moderateCommentPrompt(input);
    return output!;
  }
);
