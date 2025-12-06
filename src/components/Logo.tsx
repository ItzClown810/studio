import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-block p-2 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full", className)}>
        <svg
        className="h-12 w-12 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        >
        <path d="M12 12H4" />
        <path d="M12 8v8" />
        <path d="M12 12a4 4 0 1 0 8 0" />
        <path d="M20 8a4 4 0 1 0-8 0" />
        <path d="M4 12V4h4" />
        </svg>
    </div>
  );
}
