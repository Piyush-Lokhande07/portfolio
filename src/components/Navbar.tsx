"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Education", href: "#education" },
  { label: "Competitive", href: "#competitive-programming" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

/**
 * Centered floating pill navigation bar with active-section indicator and theme toggle.
 */
export default function Navbar() {
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;

      if (window.scrollY < 80) {
        setActiveHref("");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveHref(navItems[navItems.length - 1].href);
        return;
      }

      let current = "";
      for (const item of navItems) {
        const section = document.querySelector(item.href);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= 160) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const nextTheme = isDark ? "light" : "dark";

    root.classList.toggle("dark", !isDark);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  };

  return (
    <header className="pointer-events-none sticky top-3 z-50 flex w-full justify-center px-2 sm:top-4 sm:px-6">
      <div
        className="pointer-events-auto inline-flex max-w-full items-center rounded-full border border-[var(--border-subtle)] px-1.5 py-1 backdrop-blur-md transition-colors duration-200 min-[380px]:px-2 sm:px-2.5 sm:py-1.5"
        style={{
          backgroundColor: "var(--bg-nav)",
          boxShadow: "var(--shadow-nav)",
        }}
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-0.5 sm:gap-1"
        >
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-full px-1.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] min-[380px]:px-2.5 min-[380px]:text-xs sm:px-3.5 sm:text-[13px] ${
                  isActive
                    ? "bg-[var(--accent-subtle)] text-[var(--accent)] shadow-[inset_0_0_0_1px_var(--accent-border)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div
          className="mx-1 h-4 w-px shrink-0 bg-[var(--border-strong)] min-[380px]:mx-1.5 sm:mx-2"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          title="Toggle theme"
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:h-8 sm:w-8"
        >
          <Moon className="h-3.5 w-3.5 dark:hidden" />
          <Sun className="hidden h-3.5 w-3.5 dark:block" />
        </button>
      </div>
    </header>
  );
}
