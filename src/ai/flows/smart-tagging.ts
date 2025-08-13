'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant tags for documents using AI.
 *
 * The flow takes a document description as input and returns a list of suggested tags.
 * - `suggestTags` - A function that takes document content as input and returns suggested tags.
 * - `SuggestTagsInput` - The input type for the suggestTags function.
 * - `SuggestTagsOutput` - The return type for the suggestTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTagsInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document for which tags are to be suggested.'),
});

export type SuggestTagsInput = z.infer<typeof SuggestTagsInputSchema>;

const SuggestTagsOutputSchema = z.object({
  suggestedTags: z
    .array(z.string())
    .describe('An array of suggested tags for the document.'),
});

export type SuggestTagsOutput = z.infer<typeof SuggestTagsOutputSchema>;

export async function suggestTags(input: SuggestTagsInput): Promise<SuggestTagsOutput> {
  return suggestTagsFlow(input);
}

const suggestTagsPrompt = ai.definePrompt({
  name: 'suggestTagsPrompt',
  input: {schema: SuggestTagsInputSchema},
  output: {schema: SuggestTagsOutputSchema},
  prompt: `Suggest relevant tags for the following document content:

{{{documentContent}}}

Please provide at least three tags, and no more than five.`, // Added instructions for tag quantity.
});

const suggestTagsFlow = ai.defineFlow(
  {
    name: 'suggestTagsFlow',
    inputSchema: SuggestTagsInputSchema,
    outputSchema: SuggestTagsOutputSchema,
  },
  async input => {
    const {output} = await suggestTagsPrompt(input);
    return output!;
  }
);
