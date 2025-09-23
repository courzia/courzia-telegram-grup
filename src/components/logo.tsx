import { cn } from "@/lib/utils";

interface logoProps { className?: string }
export function Logo({ className }: logoProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(className)}
    >
      {/* <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" /> */}
      <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" />
      <path d="M12 18h.01" />
      <path d="M17.99 11.66A6 6 0 0 1 15.77 16.67" />
      <path d="m13.41 10.59 5.66-5.66" />
      <path d="M 12 2 A 10 10 0 0 0 12 22" />
    </svg>

  );
}
