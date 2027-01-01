import { ArrowUpRight } from "lucide-react";

export type ExternalLink = {
  href: string;
  label: string;
};

export function ExternalLinks({
  links,
  className,
}: {
  links: readonly ExternalLink[];
  className?: string;
}) {
  if (!links.length) return null;

  return (
    <div className={className ? `external-links ${className}` : "external-links"}>
      {links.map((link) => (
        <a
          key={link.href}
          className="link"
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.label} <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
