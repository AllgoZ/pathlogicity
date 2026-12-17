import { Icon } from "./Icon";

/** The visible play / pause control for anything that advances by itself. Hidden under reduced motion (nothing advances). */
export function AutoplayToggle({ stopped, onToggle, label, className = "" }: { stopped: boolean; onToggle: () => void; label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={stopped ? `Play ${label}` : `Pause ${label}`}
      className={`flex h-11 w-11 shrink-0 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-indigo-700 hover:bg-indigo-700 hover:text-paper motion-reduce:hidden ${className}`}
    >
      <Icon name={stopped ? "play" : "pause"} size={16} />
    </button>
  );
}
