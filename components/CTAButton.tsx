import ArrowUpRight from "./ArrowUpRight";

export default function CTAButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center justify-center gap-3
                  rounded-full border border-blue-line bg-white/50 px-6 py-4
                  font-body text-base font-medium text-black backdrop-blur-sm
                  transition-all duration-300 ease-out
                  hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-[0_8px_30px_rgba(59,86,186,0.35)]
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                  focus-visible:outline-blue-accent ${className}`}
    >
      {children}
      <ArrowUpRight className="h-5 w-5 text-navy" />
    </a>
  );
}
