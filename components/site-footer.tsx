import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="shell footer">
      <a className="logo" href="#home">
        {site.initials}
        <span>.</span>
      </a>
      <span>Designed and built with intention.</span>
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
    </footer>
  );
}
