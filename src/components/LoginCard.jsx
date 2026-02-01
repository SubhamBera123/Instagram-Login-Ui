import { useForm } from "react-hook-form";
import AppStoreButtons from "./AppStoreButton";
import { useState } from "react";

export default function LoginCard({ setPage }) {

  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: "onChange"
  });

  const [loginError, setLoginError] = useState("");

  const v = watch();

  const disabled =
    !v?.username ||
    !v?.password ||
    !!errors.username ||
    !!errors.password;

  function submit(data) {

    clearErrors();
    setLoginError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const usernameRegex = /^[a-zA-Z0-9._]{3,30}$/;

    // -------- basic input validation (same as your rules)
    if (
      !emailRegex.test(data.username) &&
      !phoneRegex.test(data.username) &&
      !usernameRegex.test(data.username)
    ) {
      setError("username", {
        type: "manual",
        message: "Enter a valid email, phone number, or username"
      });
      return;
    }

    if (!data.password || data.password.length < 6) {
      setError("password", {
        type: "manual",
        message: "Password must be at least 6 characters"
      });
      return;
    }

    // -------- localStorage login logic
    const users = JSON.parse(localStorage.getItem("ig_users")) || [];

    if (!users.length) {
      setLoginError("No account found. Please sign up first.");
      return;
    }

    const foundUser = users.find((u) =>
      u.email === data.username ||
      u.username === data.username ||
      u.phone === data.username
    );

    if (!foundUser) {
      setLoginError("Account not found.");
      return;
    }

    if (foundUser.password !== data.password) {
      setLoginError("Incorrect password.");
      return;
    }

    // success
    localStorage.setItem(
      "ig_current_user",
      JSON.stringify(foundUser)
    );

    alert("Logged in successfully!");
    console.log("Logged in user:", foundUser);
  }

  function loginWithFacebook() {
    alert("Facebook login (mock)");
  }

  return (
    <div className="w-full max-w-[350px] flex flex-col">

      {/* ---------- LOGIN CARD ---------- */}
      <div
        className="
          border border-[#dbdbdb] dark:border-neutral-700
          bg-white dark:bg-neutral-950
          px-10
          pt-10
          pb-8
          flex flex-col items-center
        "
      >

        <h1 className="ig-logo-text">Instagram</h1>

        <form
          onSubmit={handleSubmit(submit)}
          className="w-full flex flex-col gap-[6px]"
        >
          <input
            {...register("username", {
              required: "This field is required",
              validate: (value) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const phoneRegex = /^[6-9]\d{9}$/;
                const usernameRegex = /^[a-zA-Z0-9._]{3,30}$/;

                return (
                  emailRegex.test(value) ||
                  phoneRegex.test(value) ||
                  usernameRegex.test(value) ||
                  "Enter a valid email, phone number, or username"
                );
              }
            })}
            placeholder="Phone number, username, or email"
            className="ig-input"
          />

          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              }
            })}
            placeholder="Password"
            className="ig-input"
          />

          {errors.username && (
            <p className="text-[11px] text-red-500 mt-1">
              {errors.username.message}
            </p>
          )}

          {errors.password && (
            <p className="text-[11px] text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}

          {loginError && (
            <p className="text-[11px] text-red-500 mt-1">
              {loginError}
            </p>
          )}

          <button
            disabled={disabled}
            className={`
              mt-2
              h-[32px]
              rounded-md
              text-sm
              font-semibold
              text-white
              ${disabled
                ? "bg-[#b2dffc] cursor-not-allowed"
                : "bg-[#0095f6] hover:bg-[#1877f2]"}
            `}
          >
            Log in
          </button>
        </form>

        {/* OR divider */}
        <div className="flex items-center w-full my-5">
          <div className="flex-1 h-px bg-[#dbdbdb] dark:bg-neutral-700" />
          <span className="mx-4 text-[13px] font-semibold text-[#8e8e8e]">
            OR
          </span>
          <div className="flex-1 h-px bg-[#dbdbdb] dark:bg-neutral-700" />
        </div>

        <button
          onClick={loginWithFacebook}
          className="
            text-sm font-semibold
            text-[#385185]
            hover:text-[#2d4373]
            dark:text-blue-400
            dark:hover:text-blue-300
          "
        >
          Log in with Facebook
        </button>

        <button
          onClick={() => setPage("forgot")}
          className="
            mt-4 text-xs
            text-[#00376b]
            hover:text-[#00224f]
            dark:text-blue-300
            dark:hover:text-blue-200
          "
        >
          Forgot password?
        </button>

      </div>

      {/* ---------- SIGNUP CARD ---------- */}
      <div
        className="
          mt-3
          border border-[#dbdbdb] dark:border-neutral-700
          bg-white dark:bg-neutral-950
          py-5
          text-center
          text-sm
          dark:text-white
        "
      >
        If you don't have an account,{" "}
        <button
          onClick={() => setPage("signup")}
          className="font-semibold text-[#0095f6]"
        >
          sign up for Instagram.
        </button>
      </div>

      <AppStoreButtons />

    </div>
  );
}
