import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PrimaryButtonProps = {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "dark" | "light";
};

const baseClass =
  "group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition duration-300 active:scale-[0.98]";

const variants = {
  dark: "bg-ink text-paper shadow-lift hover:bg-black",
  light: "border border-line bg-white/70 text-ink shadow-sm hover:bg-white",
};

export function PrimaryButton({
  href,
  children,
  onClick,
  variant = "dark",
}: PrimaryButtonProps) {
  const className = `${baseClass} ${variants[variant]}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </button>
  );
}
