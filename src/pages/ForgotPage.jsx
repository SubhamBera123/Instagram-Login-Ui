import ForgotCard from "../components/ForgotCard";
import ThemeToggle from "../components/ThemeToggle";

export default function ForgotPage({ setPage, theme, setTheme }) {
  return (
    <div className="
        min-h-screen bg-white text-black dark:bg-black dark:text-white flex items-center justify-center relative px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
      <ForgotCard setPage={setPage} />
    </div>
  );
}
