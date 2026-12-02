"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { routes, whatsappHref } from "@/lib/site";
import { Brand } from "./brand";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              aria-current={pathname === route.href ? "page" : undefined}
              className={pathname === route.href ? "nav-link active" : "nav-link"}
            >
              {route.label}
            </Link>
          ))}
        </nav>
        <a
          className="button button-dark header-cta"
          href={whatsappHref("Hello TINKAAZ, I would like to discuss a business enquiry.")}
          target="_blank"
          rel="noreferrer"
        >
          Start an enquiry <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            aria-current={pathname === route.href ? "page" : undefined}
            className={pathname === route.href ? "mobile-nav-link active" : "mobile-nav-link"}
            onClick={closeMenu}
          >
            {route.label}
          </Link>
        ))}
        <a
          className="button button-dark mobile-nav-cta"
          href={whatsappHref("Hello TINKAAZ, I would like to discuss a business enquiry.")}
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Start an enquiry <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
