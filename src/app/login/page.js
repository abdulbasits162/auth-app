"use client";

import Link from "next/link";

import {
  useState,
  useEffect,
} from "react";

import { useRouter } from "next/navigation";

import emailjs from "@emailjs/browser";

export default function Login() {

  const router = useRouter();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [code, setCode] =
    useState("");

  const [newPassword,
    setNewPassword] = useState("");

  const [showReset,
    setShowReset] = useState(false);

  const [loading,
    setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  useEffect(() => {

    const user =
      localStorage.getItem("user");

    if (user) {
      router.replace("/dashboard");
    }

  }, []);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const res = await fetch(
      "/api/login",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify(formData),
      }
    );

    const data = await res.json();

    if (res.ok) {

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      localStorage.setItem(
        "tokenExpiry",
        (
          Date.now() +
          5 * 60 * 1000
        ).toString()
      );

      router.push("/dashboard");

    } else {

      alert(data.message);
    }
  };

  const handleForgotPassword =
    async () => {

      if (!formData.email) {
        alert(
          "Please enter email"
        );

        return;
      }

      setLoading(true);

      try {

        const res = await fetch(
          "/api/forgot-password",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              email:
                formData.email,
            }),
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          alert(data.message);

          setLoading(false);

          return;
        }

        await emailjs.send(

          "service_34tpkff",

          "template_jhkkzuc",

          {
            user_email:
              formData.email,

            message:
              `Your reset code is: ${data.code}`,
          },

          "PAnEnhm94IN3zhzJW"
        );

        alert(
          "Reset code sent to email"
        );

        setShowReset(true);

      } catch (error) {

        console.log(error);

        alert(
          "Something went wrong"
        );
      }

      setLoading(false);
    };

  const handleResetPassword =
    async () => {

      if (
        !code ||
        !newPassword
      ) {
        alert(
          "Fill all fields"
        );

        return;
      }

      try {

        const res = await fetch(
          "/api/reset-password",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              email:
                formData.email,

              code,

              newPassword,
            }),
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          alert(data.message);

          return;
        }

        alert(
          "Password updated successfully"
        );

        setShowReset(false);

      } catch (error) {

        console.log(error);

        alert(
          "Something went wrong"
        );
      }
    };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#07111f] px-4 py-10">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[450px] bg-[#101b2d] p-6 sm:p-8 rounded-3xl border border-gray-800"
      >

        <h1 className="text-white text-3xl sm:text-4xl font-bold mb-8 text-center">
          Login
        </h1>

        <div className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
          />

          <button className="w-full bg-green-500 hover:bg-green-600 transition p-3 sm:p-4 rounded-xl text-white font-bold cursor-pointer">
            Login
          </button>

          <button
            type="button"
            onClick={
              handleForgotPassword
            }
            className="w-full text-blue-400 hover:text-blue-300 transition"
          >
            {loading
              ? "Sending..."
              : "Forgot Password?"}
          </button>

          {showReset && (

            <div className="space-y-3 pt-3">

              <input
                type="text"
                placeholder="Enter 5 Digit Code"
                value={code}
                onChange={(e) =>
                  setCode(
                    e.target.value
                  )
                }
                className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(
                    e.target.value
                  )
                }
                className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
              />

              <button
                type="button"
                onClick={
                  handleResetPassword
                }
                className="w-full bg-red-500 hover:bg-red-600 transition p-3 sm:p-4 rounded-xl text-white font-bold"
              >
                Reset Password
              </button>

            </div>
          )}

          <Link href="/register">

            <button
              type="button"
              className="w-full border border-gray-600 hover:bg-gray-800 transition p-3 sm:p-4 rounded-xl text-white font-bold cursor-pointer"
            >
              Register
            </button>

          </Link>
        </div>

      </form>
    </div>
  );
}