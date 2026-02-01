import { useForm } from "react-hook-form";
import { useState } from "react";

export default function ForgotCard({ setPage }) {

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm({
    mode: "onChange"
  });

  const [infoMessage, setInfoMessage] = useState("");
  const [failMessage, setFailMessage] = useState("");

  function submit(data) {

    clearErrors();
    setInfoMessage("");
    setFailMessage("");

    const value = data.account?.trim();

    if (!value) {
      setError("account", {
        type: "manual",
        message: "This field is required"
      });
      return;
    }

    const users = JSON.parse(localStorage.getItem("ig_users")) || [];

    if (!users.length) {
      setFailMessage("No accounts found. Please sign up first.");
      return;
    }

    const found = users.find(
      (u) =>
        u.email === value ||
        u.username === value ||
        u.phone === value
    );

    if (!found) {
      setFailMessage("No account found with this information.");
      return;
    }

    // Mock sending reset link
    setInfoMessage("We sent a login link to your registered email or phone.");

    console.log("Password reset requested for:", found);
  }

  return (
    <div className="w-full max-w-[350px]">

      <div
        className="
          border border-[#dbdbdb] dark:border-neutral-700
          bg-white dark:bg-neutral-950
          px-10 py-10
          text-center
        "
      >

        <h2 className="font-semibold mb-3 dark:text-white">
          Trouble logging in?
        </h2>

        <p className="text-sm text-[#8e8e8e] mb-4">
          Enter your email, phone, or username and we&apos;ll send you a link to get back into your account.
        </p>

        <form
          onSubmit={handleSubmit(submit)}
          className="space-y-3"
        >
          <input
            {...register("account")}
            placeholder="Email, Phone or Username"
            className="ig-input"
          />

          {errors.account && (
            <p className="text-[11px] text-red-500">
              {errors.account.message}
            </p>
          )}

          {failMessage && (
            <p className="text-[11px] text-red-500">
              {failMessage}
            </p>
          )}

          {infoMessage && (
            <p className="text-[11px] text-green-600">
              {infoMessage}
            </p>
          )}

          <button
            className="w-full h-8 rounded-md bg-[#0095f6] text-white text-sm font-semibold"
          >
            Send login link
          </button>
        </form>

        <div className="mt-6">
          <button
            onClick={() => setPage("login")}
            className="text-sm font-semibold text-[#0095f6]"
          >
            Back to login
          </button>
        </div>

      </div>

    </div>
  );
}
