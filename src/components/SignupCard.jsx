import { useForm } from "react-hook-form";
import { useState } from "react";

export default function SignupCard({ setPage }) {

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors }
  } = useForm({
    mode: "onChange"
  });

  const [signupError, setSignupError] = useState("");

  const v = watch();

  const disabled =
    !v?.email || !v?.fullname || !v?.username || !v?.password ||
    !!errors.email || !!errors.username || !!errors.password;

  function submit(data) {

    setSignupError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const usernameRegex = /^[a-zA-Z0-9._]{3,30}$/;

    // -------- validation

    if (!emailRegex.test(data.email) && !phoneRegex.test(data.email)) {
      setError("email", {
        type: "manual",
        message: "Enter a valid email or phone number"
      });
      return;
    }

    if (!usernameRegex.test(data.username)) {
      setError("username", {
        type: "manual",
        message: "Enter a valid username"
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

    // -------- localStorage signup logic

    const users = JSON.parse(localStorage.getItem("ig_users")) || [];

    const emailExists = users.some(
      (u) => u.email === data.email
    );

    const usernameExists = users.some(
      (u) => u.username === data.username
    );

    if (emailExists) {
      setSignupError("An account with this email or phone already exists.");
      return;
    }

    if (usernameExists) {
      setSignupError("This username is already taken.");
      return;
    }

    const isPhone = phoneRegex.test(data.email);

    const newUser = {
      email: isPhone ? "" : data.email,
      phone: isPhone ? data.email : "",
      username: data.username,
      fullname: data.fullname,
      password: data.password
    };

    users.push(newUser);

    localStorage.setItem("ig_users", JSON.stringify(users));

    alert("Account created successfully!");

    console.log("Signup:", newUser);

    setPage("login");
  }

  function loginWithFacebook() {
    alert("Facebook signup (mock)");
  }

  return (
    <div className="w-full max-w-[350px]">

      <div
        className="
          border border-[#dbdbdb] dark:border-neutral-700
          bg-white dark:bg-neutral-950
          px-10 py-8
          flex flex-col items-center
        "
      >

        <h1 className="ig-logo-text">Instagram</h1>

        <p className="text-center text-sm text-[#8e8e8e] mb-4">
          Sign up to see photos and videos from your friends.
        </p>

        <button
          onClick={loginWithFacebook}
          className="w-full h-8 rounded-md bg-[#0095f6] text-white text-sm font-semibold mb-3"
        >
          Log in with Facebook
        </button>

        <form
          onSubmit={handleSubmit(submit)}
          className="w-full flex flex-col gap-[6px]"
        >
          <input
            {...register("email", { required: "Email or phone is required" })}
            placeholder="Mobile Number or Email"
            className="ig-input"
          />

          <input
            {...register("fullname", { required: true })}
            placeholder="Full Name"
            className="ig-input"
          />

          <input
            {...register("username", { required: true })}
            placeholder="Username"
            className="ig-input"
          />

          <input
            type="password"
            {...register("password", { required: true })}
            placeholder="Password"
            className="ig-input"
          />

          {errors.email && (
            <p className="text-[11px] text-red-500 mt-1">
              {errors.email.message}
            </p>
          )}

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

          {signupError && (
            <p className="text-[11px] text-red-500 mt-1">
              {signupError}
            </p>
          )}

          <button
            disabled={disabled}
            className={`w-full h-8 rounded-md text-sm font-semibold text-white
              ${disabled
                ? "bg-[#b2dffc] cursor-not-allowed"
                : "bg-[#0095f6] hover:bg-[#1877f2]"}
            `}
          >
            Sign up
          </button>
        </form>

      </div>

      <div
        className="
          mt-3 border border-[#dbdbdb] dark:border-neutral-700
          bg-white dark:bg-neutral-950
          py-5 text-center text-sm dark:text-white
        "
      >
        Have an account?{" "}
        <button
          onClick={() => setPage("login")}
          className="font-semibold text-[#0095f6]"
        >
          Log in
        </button>
      </div>

    </div>
  );
}
