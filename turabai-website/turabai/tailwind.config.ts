import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { sand: v("sand"), card: v("card"), ink: v("ink"), mute: v("mute"), line: v("line"), accent: v("accent"), sun: "#E67E22", dune: "#F5C58A", umber: "#2F1807" },
    fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
