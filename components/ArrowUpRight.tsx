export default function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 18L18 6M18 6H9M18 6V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
