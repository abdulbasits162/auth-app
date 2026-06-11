"use client";

import { useRouter } from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

import {
  FaShoppingBag,
  FaMoneyBill,
  FaChartLine,
} from "react-icons/fa";

export default function Dashboard() {

  const router = useRouter();

  const [user, setUser] =
    useState(null);

  useEffect(() => {

    const data = JSON.parse(
      localStorage.getItem("user")
    );

    // IF USER NOT LOGGED IN
    if (!data) {
      router.replace("/login");
    } else {
      setUser(data);
    }

  }, []);

  if (!user) {
    return (
      <div className="text-white p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="text-white">

      {/* TOP SECTION */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT CARD */}

        <div className="lg:col-span-2 bg-gradient-to-r from-red-600 to-green-700 p-6 sm:p-8 rounded-3xl mb-15">

          <h1 className="text-2xl sm:text-3xl font-bold mb-3">
            Hello {user.name}
          </h1>

          <p className="text-sm sm:text-base text-gray-100 mb-6 leading-7">
            Welcome to your E-commerce Dashboard!
            Monitor your sales, track your
            progress, and gain valuable insights.
          </p>

          <button className="bg-white text-black px-5 py-3 rounded-xl font-bold">
            Start AI
          </button>

        </div>

        {/* RIGHT CARD */}

        <div className="bg-[#101b2d] p-6 sm:p-8 rounded-3xl flex flex-col justify-between">

          <div>

            <h2 className="text-xl mb-4">
              Ideas for You
            </h2>

            <h1 className="text-2xl font-bold mb-3 leading-tight">
              Create a Blog Post for your
              product
            </h1>

            <p className="text-gray-400 leading-7">
              Create amazing AI generated
              blog content for your
              products.
            </p>

          </div>

          <button className="border border-gray-500 px-4 py-2 rounded-xl mt-6 w-fit hover:bg-gray-800 transition">
            Read Now
          </button>

        </div>
      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-7">

        {/* ORDERS */}

        <div className="bg-[#101b2d] p-6 sm:p-8 rounded-3xl">

          <div className="flex items-center gap-4 mb-6">

            <div className="bg-yellow-700 p-4 rounded-full">
              <FaShoppingBag />
            </div>

            <h2 className="text-2xl">
              Orders
            </h2>

          </div>

          <h1 className="text-3xl font-bold">
            5,312
          </h1>

        </div>

        {/* REVENUE */}

        <div className="bg-[#101b2d] p-6 sm:p-8 rounded-3xl">

          <div className="flex items-center gap-4 mb-6">

            <div className="bg-green-700 p-4 rounded-full">
              <FaMoneyBill />
            </div>

            <h2 className="text-2xl">
              Revenue
            </h2>

          </div>

          <h1 className="text-3xl font-bold">
            $120,000
          </h1>

        </div>

        {/* CONVERSION */}

        <div className="bg-[#101b2d] p-6 sm:p-8 rounded-3xl">

          <div className="flex items-center gap-4 mb-6">

            <div className="bg-blue-700 p-4 rounded-full">
              <FaChartLine />
            </div>

            <h2 className="text-2xl">
              Conversion
            </h2>

          </div>

          <h1 className="text-3xl font-bold">
            3.5%
          </h1>

        </div>
      </div>

      {/* BOTTOM SECTION */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* REVENUE */}

        <div className="lg:col-span-2 bg-[#101b2d] p-6 sm:p-8 rounded-3xl">

          <h1 className="text-3xl font-bold mb-6">
            Revenue
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

            <div className="bg-[#07111f] p-6 sm:p-8 rounded-2xl">

              <p className="text-gray-400 mb-2">
                Total Income
              </p>

              <h1 className="text-4xl sm:text-5xl font-bold text-green-400">
                $120,000
              </h1>

            </div>

            <div className="bg-[#07111f] p-6 sm:p-8 rounded-2xl">

              <p className="text-gray-400 mb-2">
                Total Expenses
              </p>

              <h1 className="text-4xl sm:text-5xl font-bold text-red-400">
                $198,214
              </h1>

            </div>
          </div>

          {/* CHART */}

          <div className="bg-[#07111f] h-[300px] sm:h-[400px] rounded-3xl flex items-center justify-center text-gray-500 text-2xl sm:text-3xl border border-gray-800">

            Revenue Chart Area

          </div>
        </div>

        {/* PRODUCT SALES */}

        <div className="bg-[#101b2d] p-6 sm:p-8 rounded-3xl">

          <h1 className="text-3xl font-bold mb-8">
            Product Sales
          </h1>

          {/* CIRCLE */}

          <div className="w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] mx-auto rounded-full border-[40px] border-green-500 flex items-center justify-center mb-10">

            <div className="w-[120px] h-[120px] sm:w-[180px] sm:h-[180px] rounded-full bg-[#101b2d]"></div>

          </div>

          <div className="space-y-5 text-lg sm:text-xl">

            <div className="flex justify-between">
              <span>Smartphones</span>
              <span className="text-green-400">
                38.1%
              </span>
            </div>

            <div className="flex justify-between">
              <span>Laptops</span>
              <span className="text-yellow-400">
                28.6%
              </span>
            </div>

            <div className="flex justify-between">
              <span>Headphones</span>
              <span className="text-blue-400">
                23.8%
              </span>
            </div>

            <div className="flex justify-between">
              <span>Cameras</span>
              <span className="text-red-400">
                9.5%
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}