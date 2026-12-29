import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
    >
      <span className="theme-toggle-icon icon-sun" aria-hidden="true">
        <Sun size={14} strokeWidth={1.85} />
      </span>
      <span className="theme-toggle-icon icon-moon" aria-hidden="true">
        <Moon size={14} strokeWidth={1.85} />
      </span>
    </button>
  );
}
