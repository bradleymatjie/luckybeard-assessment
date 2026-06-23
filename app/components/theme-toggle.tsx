"use client";

export function ThemeToggle() {
  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="fixed right-5 bottom-5 z-50 grid size-12 place-items-center rounded-full border border-neutral-300 bg-white text-amber-500 shadow-lg transition hover:scale-105 dark:border-neutral-700 dark:bg-neutral-900 dark:text-amber-300 lg:right-auto lg:left-5"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 18h6M10 22h4M8.4 14.5A6 6 0 1 1 15.6 14.5C14.6 15.2 14 16 14 17h-4c0-1-.6-1.8-1.6-2.5Z" />
      </svg>
    </button>
  );
}
