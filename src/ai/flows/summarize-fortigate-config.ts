'use server';
/**
 * @fileOverview Un flujo de Genkit para resumir configuraciones en ejecución de FortiGate.
 *
 * - summarizeFortiGateConfig - Función que procesa una configuración de FortiGate y devuelve un resumen de alto nivel.
 * - SummarizeFortiGateConfigInput - El tipo de entrada para la función summarizeFortiGateConfig.
 * - SummarizeFortiGateConfigOutput - El tipo de salida para la función summarizeFortiGateConfig.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFortiGateConfigInputSchema = z.object({
  fortiGateConfig: z
    .string()
    .describe('La configuración completa en ejecución del dispositivo FortiGate 50E.'),
});
export type SummarizeFortiGateConfigInput = z.infer<
  typeof SummarizeFortiGateConfigInputSchema
>;

const SummarizeFortiGateConfigOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'Un resumen conciso y de alto nivel de la configuración en ejecución de FortiGate, destacando ajustes clave y políticas.'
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
  prompt: `Eres un administrador de red experto especializado en firewalls FortiGate. Tu tarea es analizar la configuración en ejecución proporcionada de un FortiGate y generar un resumen conciso y de alto nivel en ESPAÑOL. Céntrate en aspectos importantes como:
- Rol general del dispositivo (ej. firewall, router, gateway VPN)
- Interfaces de red principales y sus configuraciones IP
- Políticas de firewall significativas (ej. reglas de permitir/denegar, NAT)
- Configuraciones de VPN (si están presentes)
- Protocolos de enrutamiento
- Perfiles de seguridad (ej. antivirus, filtro web, IPS)
- Cualquier configuración personalizada notable o desviaciones de los valores predeterminados

Asegúrate de que el resumen sea fácil de entender para otro administrador de red y resalte los elementos críticos de seguridad y conectividad de red. RESPONDE SIEMPRE EN ESPAÑOL.

Configuración en Ejecución de FortiGate:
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
