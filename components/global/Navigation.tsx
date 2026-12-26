"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";

export default function Navigation() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  const close = () => {
    if (menuRef.current) menuRef.current.open = false;
  };
  useEffect(close, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menuRef.current?.open) return;
      close();
      menuRef.current.querySelector("summary")?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const links = NAV_LINKS.map((link) => (
    <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} onClick={close}>
      {link.label}
    </Link>
  ));

  return (
    <header className="site-head on-dark">
      <nav className="site-links" aria-label="Main">
        {links}
      </nav>
      <details ref={menuRef} className="site-menu">
        <summary>
          <span className="when-closed">Menu</span>
          <span className="when-open">Close</span>
        </summary>
        <nav aria-label="Main">
          {links}
          <small>Central Coast, Australia. Working with people anywhere.</small>
        </nav>
      </details>
    </header>
  );
}
