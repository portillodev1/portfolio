/**
 * Divide o título do hero logo depois da primeira vírgula, como no Figma
 * ("Gabriel Portillo," ↵ "desenvolvedor back-end .NET"). Sem vírgula, ou sem texto depois
 * dela, devolve o texto inteiro.
 */
export function splitHeading(text: string): [string] | [string, string] {
  const comma = text.indexOf(',');
  if (comma === -1) return [text];
  const rest = text.slice(comma + 1).trim();
  if (rest === '') return [text];
  return [text.slice(0, comma + 1), rest];
}
