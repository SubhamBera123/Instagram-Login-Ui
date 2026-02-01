import { useEffect, useState } from "react";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPage from "./pages/ForgotPage";

export default function App() {

  const [theme, setTheme] = useState("light");
  const [page, setPage] = useState("login");

  useEffect(() => {
    const root = document.documentElement;

    theme === "dark"
      ? root.classList.add("dark")
      : root.classList.remove("dark");
  }, [theme]);

  return (
    <>
      {page === "login" && (
        <LoginPage setPage={setPage} theme={theme} setTheme={setTheme} />
      )}

      {page === "signup" && (
        <SignupPage setPage={setPage} theme={theme} setTheme={setTheme} />
      )}

      {page === "forgot" && (
        <ForgotPage setPage={setPage} theme={theme} setTheme={setTheme} />
      )}
    </>
  );
}
