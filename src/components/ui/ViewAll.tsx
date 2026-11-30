import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ViewAllProps = {
  children: React.ReactNode;
} & ({ href: string; onClick?: never } | { href?: never; onClick: () => void });

const className =
  "group inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-foreground/25 bg-foreground/[0.07] px-4 text-[14px] font-semibold text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark";

/** The "View all" call to action: a link when given `href`, otherwise a button. */
export function ViewAll({ children, href, onClick }: ViewAllProps) {
  const body = (
    <>
      {children}
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {body}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {body}
    </button>
  );
}
