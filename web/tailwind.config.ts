import type { Config } from "tailwindcss"

export default {
  prefix: "sa-",
  content: ["./index.html", "./src/**/*.{vue,ts}"],
  theme: {
    extend: {}
  },
  plugins: []
} satisfies Config
