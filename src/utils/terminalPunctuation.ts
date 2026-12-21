export function withTerminalPunctuation(text: string) {
  const trimmed = text.trimEnd()
  if (trimmed === "" || /[\p{P}\p{S}]$/u.test(trimmed))
    return trimmed
  return `${trimmed}.`
}
