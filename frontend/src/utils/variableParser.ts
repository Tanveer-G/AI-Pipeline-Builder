const VAR_REGEX = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

export function extractVariables(text: string): string[] {
  if (!text) return [];

  const vars = new Set<string>();
  let match: RegExpExecArray | null;

  while ((match = VAR_REGEX.exec(text)) !== null) {
    vars.add(match[1]);
  }

  return [...vars];
}
