export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="
        px-3 py-1.5 text-xs rounded-full
        border border-[#dbdbdb]
        dark:border-neutral-700
        bg-white dark:bg-neutral-900
        dark:text-white
        hover:bg-neutral-100
        dark:hover:bg-neutral-800
        transition
      "
    >
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
}
