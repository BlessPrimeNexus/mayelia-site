import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", fg: "var(--fg)", muted: "var(--muted)", body: "var(--body)", card: "var(--card)", chip: "var(--chip)", navy: "var(--navy)",
        line: "var(--line)", accent: "var(--accent)", ink: "var(--ink)", onink: "var(--onink)",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"], serif: ["var(--font-serif)", "Georgia", "serif"] },
    },
  },
  plugins: [],
};
export default config;
