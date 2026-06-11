"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {

  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      router.replace("/dashboard");
    }
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [picture, setPicture] =
    useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const data = new FormData();

    data.append(
      "name",
      formData.name
    );

    data.append(
      "email",
      formData.email
    );

    data.append(
      "phone",
      formData.phone
    );

    data.append(
      "password",
      formData.password
    );

    data.append(
      "picture",
      picture
    );

    const res = await fetch(
      "/api/register",
      {
        method: "POST",
        body: data,
      }
    );

    const result =
      await res.json();

    alert(result.message);

    if (res.ok) {
      router.replace("/login");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#07111f] px-4 py-10">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[450px] bg-[#101b2d] p-6 sm:p-8 rounded-3xl border border-gray-800"
      >

        <h1 className="text-white text-3xl sm:text-4xl font-bold text-center mb-8">
          Register
        </h1>

        <div className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-3 sm:p-4 rounded-xl bg-[#07111f] border border-gray-700 text-white outline-none"
            onChange={handleChange}
          />

          <input
            type="file"
            className="w-full text-white"
            onChange={(e) =>
              setPicture(
                e.target.files[0]
              )
            }
          />

          <button className="w-full bg-green-500 hover:bg-green-600 transition p-3 sm:p-4 rounded-xl text-white font-bold cursor-pointer">
            Register
          </button>

          {/* LOGIN BUTTON */}

          <Link href="/login">

            <button
              type="button"
              className="w-full border border-gray-600 hover:bg-gray-800 transition p-3 sm:p-4 rounded-xl text-white font-bold cursor-pointer"
            >
              Login
            </button>

          </Link>
        </div>

      </form>
    </div>
  );
}