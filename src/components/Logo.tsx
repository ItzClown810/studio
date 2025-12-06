import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-block", className)}>
        <svg
            className="h-full w-full"
            viewBox="0 0 120 100"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: 'hsl(var(--accent))', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: 'hsl(var(--primary))', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            <path 
                d="M60 95C58.3 93.4 51.2 86.8 43.3 79.5C28.2 65.5 20 52.1 20 37.4C20 21.3 32.4 9 48.3 9C57.3 9 65.4 13.9 70 21.5C69.6 15.1 65.3 10 59 10C67.5 10 75.1 14.8 80 22C84.9 14.8 92.5 10 101 10C112.3 10 120 18.7 120 29.8C120 44.5 110.8 59.8 95.8 74.5L86.7 83.1C78.8 90.4 61.7 96.6 60 95Z"
                transform="scale(0.8) translate(-10, 0)"
                fill="url(#logoGradient)"
            />
            <path
                d="M22 51 H 30 L 34 47 L 38 55 L 42 42 L 46 51 H 88"
                fill="none"
                stroke="black"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                 transform="scale(0.8) translate(-10, 0)"
            />
             <text x="45" y="60" fontFamily="Poppins, sans-serif" fontWeight="bold" fontSize="34" fill="black" textAnchor="middle">RZ</text>
             <path
                d="M 20 51 L 22 51"
                 fill="none"
                stroke="url(#logoGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="scale(0.8) translate(-10, 0)"
            />
             <path
                d="M 88 51 L 90 51"
                 fill="none"
                stroke="url(#logoGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="scale(0.8) translate(-10, 0)"
            />
            <circle cx="14.4" cy="40.8" r="3" fill="url(#logoGradient)" transform="scale(0.8) translate(-10, 0)" />
            <circle cx="91.6" cy="40.8" r="3" fill="url(#logoGradient)" transform="scale(0.8) translate(-10, 0)" />

            <text x="35" y="30" fontFamily="Poppins, sans-serif" fontWeight="normal" fontSize="10" fill="white">🎵</text>
            <text x="80" y="30" fontFamily="Poppins, sans-serif" fontWeight="normal" fontSize="10" fill="white">🎵</text>
        </svg>
    </div>
  );
}