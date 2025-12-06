import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-block", className)}>
        <svg
            className="h-full w-full"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#00A3FF', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#E540C8', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            <path 
                d="M50 95C48.3 93.4 41.2 86.8 33.3 79.5C18.2 65.5 10 52.1 10 37.4C10 21.3 22.4 9 38.3 9C47.3 9 55.4 13.9 60 21.5C59.6 15.1 55.3 10 49 10C57.5 10 65.1 14.8 70 22C74.9 14.8 82.5 10 91 10C102.3 10 110 18.7 110 29.8C110 44.5 100.8 59.8 85.8 74.5L76.7 83.1C68.8 90.4 51.7 96.6 50 95Z"
                transform="scale(0.8) translate(-10, -5)"
                fill="url(#logoGradient)"
            />
            <path
                d="M22 51 H 30 L 34 47 L 38 55 L 42 42 L 46 51 H 78 L 82 47 L 86 55 L 90 42 L 94 51 H 102"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="scale(0.8) translate(-10, -5)"
            />
            <path
                d="M32 40 C 32 36, 38 35, 38 39 C 38 43, 32 42, 32 38"
                fill="white"
                transform="scale(0.8) translate(-10, -5)"
            />
            <path
                d="M38 39 V 28 H 42"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="scale(0.8) translate(-10, -5)"
            />
            <path
                d="M82 40 C 82 36, 88 35, 88 39 C 88 43, 82 42, 82 38"
                fill="white"
                transform="scale(0.8) translate(-10, -5)"
            />
            <path
                d="M88 39 V 28 H 92"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="scale(0.8) translate(-10, -5)"
            />
        </svg>
    </div>
  );
}