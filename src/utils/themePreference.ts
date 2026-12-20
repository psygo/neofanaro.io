import type { ThemePreference } from "@types"

export const themePreferences: ThemePreference[] = [
  "light",
  "dark",
  "system",
]

export function toThemePreference(
  value: string | null | undefined,
): ThemePreference | undefined {
  return themePreferences.find((option) => option === value)
}
