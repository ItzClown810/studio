'use server';
/**
 * @fileOverview An AI flow to generate icebreaker questions for dating app conversations.
 *
 * - getIcebreaker - A function that generates an icebreaker message.
 * - IcebreakerInput - The input type for the getIcebreaker function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const UserProfileSchema = z.object({
  name: z.string().describe('The name of the user.'),
  interests: z.array(z.string()).describe('A list of the user\'s interests.'),
  bio: z.string().describe('The user\'s biography.'),
});

export const IcebreakerInputSchema = z.object({
  user1: UserProfileSchema.describe('The profile of the first user.'),
  user2: UserProfileSchema.describe('The profile of the second user.'),
});

export type IcebreakerInput = z.infer<typeof IcebreakerInputSchema>;

const IcebreakerOutputSchema = z.string().describe('A single, friendly, and engaging icebreaker question or message, no longer than two sentences.');


export async function getIcebreaker(input: IcebreakerInput): Promise<string> {
  return icebreakerFlow(input);
}

const icebreakerPrompt = ai.definePrompt({
    name: 'icebreakerPrompt',
    input: { schema: IcebreakerInputSchema },
    output: { schema: IcebreakerOutputSchema },
    prompt: `You are a helpful and creative assistant for a music-focused dating app called Ritmaz. Your goal is to help users start engaging conversations.

    You will be given the profiles of two users, {{user1.name}} and {{user2.name}}.

    User 1 Profile:
    - Name: {{user1.name}}
    - Bio: "{{user1.bio}}"
    - Interests: {{#each user1.interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

    User 2 Profile:
    - Name: {{user2.name}}
    - Bio: "{{user2.bio}}"
    - Interests: {{#each user2.interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

    Based on their shared interests or unique aspects of their profiles, generate a single, friendly, and fun icebreaker message from {{user1.name}} to {{user2.name}}. The message should be a question to encourage a response. Keep it concise (one or two sentences max). Do not use placeholders like "[shared interest]". Be specific.

    Example output:
    "Hey {{user2.name}}! I saw you're into Indie music too. If you could only listen to one indie band for the rest of your life, who would it be?"
    "Hi {{user2.name}}, your bio mentions you love live gigs. What's the most unforgettable concert you've ever been to?"
    `,
});

const icebreakerFlow = ai.defineFlow(
  {
    name: 'icebreakerFlow',
    inputSchema: IcebreakerInputSchema,
    outputSchema: IcebreakerOutputSchema,
  },
  async (input) => {
    const { output } = await icebreakerPrompt(input);
    return output ?? 'Hey! I saw we have similar taste in music. What have you been listening to lately?';
  }
);
