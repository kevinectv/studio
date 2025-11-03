'use server';

/**
 * @fileOverview This file defines a Genkit flow for dynamically filtering radio stations based on user preferences.
 *
 * It includes:
 * - `getFilteredStations` - A function that suggests radio station filters based on user input.
 * - `FilteredStationsInput` - The input type for the `getFilteredStations` function.
 * - `FilteredStationsOutput` - The output type for the `getFilteredStations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilteredStationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('The user preferences for radio stations, e.g., genres, moods, artists.'),
});
export type FilteredStationsInput = z.infer<typeof FilteredStationsInputSchema>;

const FilteredStationsOutputSchema = z.object({
  suggestedFilters: z
    .string()
    .describe('Suggested filters or parameters for radio stations based on user preferences.'),
});
export type FilteredStationsOutput = z.infer<typeof FilteredStationsOutputSchema>;

export async function getFilteredStations(input: FilteredStationsInput): Promise<FilteredStationsOutput> {
  return dynamicStationFilteringFlow(input);
}

const dynamicStationFilteringPrompt = ai.definePrompt({
  name: 'dynamicStationFilteringPrompt',
  input: {schema: FilteredStationsInputSchema},
  output: {schema: FilteredStationsOutputSchema},
  prompt: `You are an AI assistant helping users discover new radio stations based on their preferences.

  Based on the user's preferences, suggest filters or parameters to refine their search.

  User Preferences: {{{userPreferences}}}

  Suggest relevant filters or parameters to help the user find radio stations they'll enjoy.
  Be concise and provide filters that can be applied to a list of radio stations.
  For example, suggest genres, moods, or specific artists if appropriate.
  `, // Updated prompt content
});

const dynamicStationFilteringFlow = ai.defineFlow(
  {
    name: 'dynamicStationFilteringFlow',
    inputSchema: FilteredStationsInputSchema,
    outputSchema: FilteredStationsOutputSchema,
  },
  async input => {
    const {output} = await dynamicStationFilteringPrompt(input);
    return output!;
  }
);
