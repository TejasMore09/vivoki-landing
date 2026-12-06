import type { Person } from "@/lib/types";
import { cn } from "@/lib/cn";

const sizes = {
  xs: "size-5 text-[8px]",
  sm: "size-6 text-[9px]",
  md: "size-8 text-[11px]",
  lg: "size-10 text-sm",
} as const;

interface AvatarProps {
  person: Pick<Person, "initials" | "avatarClass" | "name">;
  size?: keyof typeof sizes;
  className?: string;
}

/** Initials avatar. Decorative: the person's name is always shown as text nearby. */
export function Avatar({ person, size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white ring-2 ring-white/80",
        person.avatarClass,
        sizes[size],
        className,
      )}
    >
      {person.initials}
    </span>
  );
}
