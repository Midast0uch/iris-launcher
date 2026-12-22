import { useTheme } from "@/contexts/ThemeContext";
import { ageColor } from "@/lib/mark/paint";
import { HUES } from "./stage";

/** Icons made of the mark's dots, on a grid of 7 x 7. O is a larger dot. */
const DOTS = {
  home: ["   #   ", "  # #  ", " #   # ", "#     #", " #   # ", " #   # ", " ##### "],
  identity: ["  ###  ", "  # #  ", "  ###  ", "       ", " ##### ", "#     #", "#     #"],
  settings: ["# O # #", "       ", "       ", "# # # O", "       ", "       ", "O # # #"],
  source: ["  # #  ", " #   # ", "#     #", "#     #", "#     #", " #   # ", "  # #  "],
  chat: [" ##### ", "#     #", "#     #", "#     #", " ##### ", " #     ", "#      "],
  done: ["       ", "      #", "     # ", "#   #  ", " # #   ", "  #    ", "       "],
  voice: ["   #   ", "   # # ", " # # # ", " # # # ", " # # # ", "   # # ", "   #   "],
  model: ["  ###  ", " #   # ", "#  #  #", "# # # #", "#  #  #", " #   # ", "  ###  "],
  phone: [" ##### ", " #   # ", " #   # ", " #   # ", " #   # ", " # # # ", " ##### "],
} as const;
export type DotIconName = keyof typeof DOTS;

export function DotIcon({ name, size = 22 }: { name: DotIconName; size?: number }) {
  const { theme } = useTheme();
  const dots = DOTS[name].flatMap((row, y) => [...row].flatMap((c, x) => (c === " " ? [] : [{ x, y, big: c === "O" }])));
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      {dots.map(({ x, y, big }, i) => (
        <circle key={i} cx={1.5 + x * 1.5} cy={1.5 + y * 1.5} r={big ? 1.05 : 0.62 - (0.1 * i) / dots.length}
          fill={ageColor(HUES, (theme === "light" ? 0.25 : 0) + (0.75 * i) / dots.length)} />
      ))}
    </svg>
  );
}
