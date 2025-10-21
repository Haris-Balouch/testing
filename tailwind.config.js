/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {},
  },
  safelist: ["col-span-1", "col-span-2", "col-span-3", "col-span-4"],
  safelist: [
    // === Backgrounds ===
    "bg-[#e4e4e7]",
    "bg-[#f97316]",
    "bg-[#f4f4f5]",
    "bg-[#3f3f46]",
    "bg-[#27272a]",
    "bg-[#ea580c]",
    "bg-[#c2410c]",
    "bg-[#ffffff]",

    // === Text ===
    "text-[#18181b]",
    "text-[#ffffff]",
    "text-[#f4f4f5]",
    "dark:text-zinc-100",
    "text-zinc-900",

    "hover:bg-[rgb(212_212_216_/_0.9)]", // soft gray hover
    "hover:bg-[rgb(82_82_91_/_0.9)]", // dark gray hover (used in dark mode)
    "hover:bg-[#e4e4e7]", // light gray hover
    "hover:bg-[#d6d6d7]", // slightly darker gray for visibility
    "hover:bg-[#ea580c]", // orange hover for operators
    "hover:bg-[#c2410c]", // darker orange for "=" button
    "hover:bg-[#3f3f46]", // dark gray hover for dark mode
    "hover:bg-[#f4f4f5]", // very light gray hover fallback
    "dark:hover:bg-[#52525b]",

    // === Focus Rings ===
    "focus:ring-[#a1a1aa]",
    "focus:ring-[#fb923c]",
    "focus:ring-[#52525b]",
    "focus:ring-[#52525b6]",
    "focus:ring-[#71717a]",

    // === Dark Mode Variants ===
    "dark:bg-[#3f3f46]",
    "dark:bg-[#27272a]",
    "dark:hover:bg-[rgb(82_82_91_/_0.9)]",
    "dark:hover:bg-[#3f3f46]",
    "dark:hover:bg-[#f4f4f5]",
    "dark:focus:ring-[#71717a]",
    "dark:focus:ring-[#52525b]",
    "dark:focus:ring-[#52525b6]",
  ],
  plugins: [],
};
