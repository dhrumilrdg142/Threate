export const themeConfig = {
  defaultTheme: "dark",
  storageKey: "threate-theme"
} as const;

export const themeTokens = {
  colors: {
    primary: "rgb(var(--color-primary))",
    background: "rgb(var(--color-background))",
    text: "rgb(var(--color-text))",
    card: "rgb(var(--color-card))",
    border: "rgb(var(--color-border))"
  },
  radius: {
    large: "var(--radius-lg)",
    xlarge: "var(--radius-xl)"
  }
} as const;
