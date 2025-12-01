'use server';

/**
 * @fileOverview AI-powered tool to generate an interactive skills chart from a text prompt.
 *
 * - generateSkillsChart - A function that handles the skills chart generation process.
 * - GenerateSkillsChartInput - The input type for the generateSkillsChart function.
 * - GenerateSkillsChartOutput - The return type for the generateSkillsChart function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSkillsChartInputSchema = z.object({
  skillsDescription: z
    .string()
    .describe(
      'A text description of the developers skills and proficiency levels.'
    ),
});
export type GenerateSkillsChartInput = z.infer<typeof GenerateSkillsChartInputSchema>;

const GenerateSkillsChartOutputSchema = z.object({
  chartData: z
    .string()
    .describe(
      'A JSON string representing the data for the skills chart, including skill names and proficiency levels.'
    ),
});
export type GenerateSkillsChartOutput = z.infer<typeof GenerateSkillsChartOutputSchema>;

export async function generateSkillsChart(input: GenerateSkillsChartInput): Promise<GenerateSkillsChartOutput> {
  return generateSkillsChartFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSkillsChartPrompt',
  input: {schema: GenerateSkillsChartInputSchema},
  output: {schema: GenerateSkillsChartOutputSchema},
  prompt: `You are an AI assistant specialized in creating data for interactive skills charts.

  Based on the provided description of a developer's skills and proficiency levels, generate a JSON string that represents the chart data.
  The JSON structure should include skill names and their corresponding proficiency levels (on a scale of 1 to 10).

  Skills Description: {{{skillsDescription}}}

  Ensure the output is a valid JSON string that can be directly used to render an interactive skills chart in a web application.  Include at least 5 skills.

  Example:
  {
    "chartData": "[{\"skill\": \"JavaScript\", \"proficiency\": 9}, {\"skill\": \"TypeScript\", \"proficiency\": 8}, {\"skill\": \"React\", \"proficiency\": 9}, {\"skill\": \"Node.js\", \"proficiency\": 7}, {\"skill\": \"HTML/CSS\", \"proficiency\": 10}]"
  }`,
});

const generateSkillsChartFlow = ai.defineFlow(
  {
    name: 'generateSkillsChartFlow',
    inputSchema: GenerateSkillsChartInputSchema,
    outputSchema: GenerateSkillsChartOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
