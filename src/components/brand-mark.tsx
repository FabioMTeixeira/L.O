import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-auto shrink-0", className)}
      aria-hidden="true"
    >
      {/* Stylized L */}
      <path
        d="M5 7V28H19"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-foreground"
      />
      {/* Stylized O */}
      <circle
        cx="31"
        cy="17.5"
        r="10.5"
        stroke="currentColor"
        strokeWidth="4.2"
        className="text-primary"
      />
      {/* Airflow waves cutting through O (matching L.O Climatização monogram) */}
      <path
        d="M15 15.5C21 12.5 27 12.5 34 15.5C38.5 17.4 42 17 45 15.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="text-foreground"
      />
      <path
        d="M18 20.5C23.5 18 29 18 35.5 20.5C39.2 21.9 42.2 21.6 45 20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="text-primary"
      />
    </svg>
  );
}
