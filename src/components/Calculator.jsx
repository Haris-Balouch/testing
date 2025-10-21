import { useState } from "react";

const Objects = [
  {
    id: 1,
    value: "AC",
    bg: "#e4e4e7",
    colSpan: 1,
    hoverBg: "rgb(212 212 216 / 0.9)",
    text: "#18181b",
    darkBg: "#3f3f46",
    darkHoverBg: "rgb(82 82 91 / 0.9)",
    darkFocusRing: "#71717a",
    focusRing: "#a1a1aa",
  },
  {
    id: 2,
    value: "±",
    bg: "#e4e4e7",
    colSpan: 1,
    hoverBg: "rgb(212 212 216 / 0.9)",
    text: "#18181b",
    darkBg: "#3f3f46",
    darkHoverBg: "rgb(82 82 91 / 0.9)",
    darkFocusRing: "#71717a",
    focusRing: "#a1a1aa",
  },

  {
    id: 3,
    value: "%",
    bg: "#f97316",
    colSpan: 1,
    hoverBg: "rgb(212 212 216 / 0.9)",
    text: "#18181b",
    darkBg: "#3f3f46",
    darkHoverBg: "rgb(82 82 91 / 0.9)",
    darkFocusRing: "#71717a",
    focusRing: "#a1a1aa",
  },
  {
    id: 4,
    value: "÷",
    bg: "#f97316",
    colSpan: 1,
    hoverBg: "#ea580c",
    text: "#ffffff ",
    darkBg: "",
    darkHoverBg: "",
    darkFocusRing: "",
    focusRing: "#fb923c",
  },
  {
    id: 5,
    value: "7",
    bg: "#f4f4f5",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b6",
    darkBg: "#27272a",
  },
  {
    id: 6,
    value: "8",
    bg: "#f4f4f5  ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b6",
    darkBg: "#27272a",
  },
  {
    id: 7,
    value: "9",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7 ",
    text: "#18181b",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b6",
    darkBg: "#27272a",
  },

  {
    id: 8,
    value: "×",
    bg: "#f97316 ",
    colSpan: 1,
    hoverBg: "#ea580c",
    text: "#ffffff ",
    darkBg: "",
    darkHoverBg: "",
    darkFocusRing: "",
    focusRing: "#fb923c",
  },
  {
    id: 9,
    value: "4",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#f4f4f5",
    focusRing: "#a1a1aa",
    darkFocusRing: "#52525b",
  },
  {
    id: 10,
    value: "5",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#f4f4f5",
    focusRing: "#a1a1aa",
    darkFocusRing: "#52525b",
  },
  {
    id: 11,
    value: "6",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#f4f4f5",
    focusRing: "#a1a1aa",
    darkFocusRing: "#52525b",
  },
  {
    id: 12,
    value: "-",
    bg: "#f97316 ",
    colSpan: 1,
    hoverBg: "#ea580c",
    text: "#ffffff ",
    darkBg: "",
    darkHoverBg: "",
    darkFocusRing: "",
    focusRing: "#fb923c",
  },
  {
    id: 13,
    value: "1",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b",
  },
  {
    id: 14,
    value: "2",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b",
  },
  {
    id: 15,
    value: "3",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b",
  },
  {
    id: 16,
    value: "+",
    bg: "#f97316 ",
    colSpan: 1,
    hoverBg: "#ea580c",
    text: "#ffffff ",
    darkBg: "",
    darkHoverBg: "",
    darkFocusRing: "",
    focusRing: "#fb923c",
  },
  {
    id: 17,
    value: "0",
    bg: "#f4f4f5 ",
    colSpan: 2,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b",
  },
  {
    id: 18,
    value: ".",
    bg: "#f4f4f5 ",
    colSpan: 1,
    hoverBg: "#e4e4e7",
    text: "#18181b",
    darkBg: "#27272a",
    darkHoverBg: "#3f3f46",
    focusRing: "#a1a1aa ",
    darkFocusRing: "#52525b",
  },
  {
    id: 19,
    value: "=",
    bg: "#ea580c",
    colSpan: 1,
    hoverBg: "#c2410c",
    text: "#ffffff ",
    darkBg: "",
    darkHoverBg: "",
    darkFocusRing: "",
    focusRing: "#fb923c",
  },
];

export default function Calculator() {
  const [toggle, setToggle] = useState("");

  const handleClick = (value) => {
    if (value === "AC") {
      setToggle("");
    } else if (value === "=") {
      try {
        // Replace symbols for calculation
        const expression = toggle.replace(/×/g, "*").replace(/÷/g, "/");
        setToggle(eval(expression).toString());
      } catch {
        setToggle("Error");
      }
    } else {
      setToggle((prev) => prev + value);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800 flex items-center justify-center p-4">
      <div className="w-full max-w-xs sm:max-w-sm rounded-3xl shadow-2xl border border-zinc-200/60 dark:border-zinc-700/50 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="text-right">
            <div className="text-xs uppercase tracking-widest text-zinc-400 select-none">
              Calculator
            </div>
            <div>
              <input
                onChange={(e) => {
                  const input = e.target.value;
                  const validInput = input.replace(/[^0-9+\-*/÷×.%]/g, "");
                  setToggle(validInput);
                }}
                value={toggle}
                className="mt-2 h-16 sm:h-20 w-full text-right text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50 select-none overflow-x-auto bg-transparent outline-none"
                placeholder="0"
                type="text"
              />
            </div>
          </div>
        </div>

        <div className="px-5 pb-5 sm:px-6 sm:pb-6">
          <div
            className="grid grid-cols-4 gap-2 sm:gap-3"
            aria-label="calculator keypad"
          >
            {Objects.map((value) => (
              <button
                key={value.id}
                onClick={() => handleClick(value.value)} // ✅ fixed click
                type="button"
                className={`h-14 sm:h-16 rounded-full bg-[${value.bg}] text-[${
                  value.text
                }] hover:bg-[${
                  value.hoverBg
                }] font-medium text-xl shadow transition ${
                  value.colSpan === 2 ? "col-span-2" : "col-span-1"
                }`}
              >
                {value.value}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
