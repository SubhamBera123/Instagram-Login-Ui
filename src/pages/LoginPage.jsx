import LoginCard from "../components/LoginCard";
import ThemeToggle from "../components/ThemeToggle";
import PhoneFrame from "../components/PhoneFrame";

export default function LoginPage({ setPage, theme, setTheme }) {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white flex items-center justify-center relative px-4
">

      <div className="absolute top-4 right-4">
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>

      {/* main container */}
      <div className="flex items-center gap-12">

        {/* phone frame (desktop only) */}
        <PhoneFrame />

        {/* login box */}
        <LoginCard setPage={setPage} />

      </div>

    </div>
  );
}
