'use server';
/**
 * @fileOverview A Genkit flow for summarizing FortiGate running configurations.
 *
 * - summarizeFortiGateConfig - A function that processes a FortiGate configuration and returns a high-level summary.
 * - SummarizeFortiGateConfigInput - The input type for the summarizeFortiGateConfig function.
 * - SummarizeFortiGateConfigOutput - The return type for the summarizeFortiGateConfig function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFortiGateConfigInputSchema = z.object({
  fortiGateConfig: z
    .string()
    .describe('The complete running configuration of the FortiGate 50E device.'),
});
export type SummarizeFortiGateConfigInput = z.infer<
  typeof SummarizeFortiGateConfigInputSchema
>;

const SummarizeFortiGateConfigOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise, high-level summary of the FortiGate running configuration, highlighting key settings and policies.'
    ),
});
export type SummarizeFortiGateConfigOutput = z.infer<
  typeof SummarizeFortiGateConfigOutputSchema
>;

export async function summarizeFortiGateConfig(
  input: SummarizeFortiGateConfigInput
): Promise<SummarizeFortiGateConfigOutput> {
  return summarizeFortiGateConfigFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeFortiGateConfigPrompt',
  input: {schema: SummarizeFortiGateConfigInputSchema},
  output: {schema: SummarizeFortiGateConfigOutputSchema},
  prompt: `You are an expert network administrator specializing in FortiGate firewalls. Your task is to analyze the provided FortiGate running configuration and generate a concise, high-level summary of its key settings and policies. Focus on important aspects such as:
- Overall device role (e.g., firewall, router, VPN gateway)
- Major network interfaces and their IP configurations
- Significant firewall policies (e.g., allow/deny rules, NAT)
- VPN configurations (if present)
- Routing protocols
- Security profiles (e.g., antivirus, web filter, IPS)
- Any notable custom configurations or deviations from defaults

Ensure the summary is easy to understand for another network administrator and highlights critical security and network connectivity elements.

FortiGate Running Configuration:
{{{fortiGateConfig}}}`,
});

const summarizeFortiGateConfigFlow = ai.defineFlow(
  {
    name: 'summarizeFortiGateConfigFlow',
    inputSchema: SummarizeFortiGateConfigInputSchema,
    outputSchema: SummarizeFortiGateConfigOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
