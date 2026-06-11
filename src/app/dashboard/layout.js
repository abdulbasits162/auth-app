"use client";

import { useEffect, useState } from "react";

import {
  FaShoppingBag,
  FaFile,
  FaLock,
  FaBars,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";

import Link from "next/link";

import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}) {

  const router = useRouter();

  const [user, setUser] =
    useState(null);

  const [openPages,
    setOpenPages] =
    useState(false);

  const [showLogout,
    setShowLogout] =
    useState(false);

  const [sidebarOpen,
    setSidebarOpen] =
    useState(false);

  useEffect(() => {

    const checkAuth =
      async () => {

        const res =
          await fetch(
            "/api/me"
          );

        if (!res.ok) {

          localStorage.removeItem(
            "user"
          );

          localStorage.removeItem(
            "tokenExpiry"
          );

          router.replace(
            "/login"
          );

          return;
        }

        const user =
          JSON.parse(
            localStorage.getItem(
              "user"
            )
          );

        setUser(user);
      };

    checkAuth();

  }, []);

useEffect(() => {

  const expiry =
    localStorage.getItem(
      "tokenExpiry"
    );

  if (!expiry) return;

  const remainingTime =
    Number(expiry) -
    Date.now();

  if (
    remainingTime <= 0
  ) {

    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "tokenExpiry"
    );

    router.replace(
      "/login"
    );

    return;
  }

  const timer =
    setTimeout(
      async () => {

        await fetch(
          "/api/logout",
          {
            method: "POST",
          }
        );

        localStorage.removeItem(
          "user"
        );

        localStorage.removeItem(
          "tokenExpiry"
        );

        router.replace(
          "/login"
        );

      },
      remainingTime
    );

  return () =>
    clearTimeout(timer);

}, []);

  // LOGOUT FUNCTION

  const handleLogout = async () => {

    await fetch(
      "/api/logout",
      {
        method: "POST",
      }
    );

    localStorage.removeItem("user");

    router.replace("/login");
  };

  if (!user) {

    return (
      <div className="text-white p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-[#07111f] min-h-screen text-white flex">

      {/* MOBILE TOPBAR */}

      <div className="md:hidden fixed top-0 left-0 w-full h-[70px] bg-[#081120] border-b border-gray-800 flex items-center justify-between px-5 z-50">

        <h1 className="text-2xl font-bold text-green-400">
          Dasher
        </h1>

        <button
          onClick={() =>
            setSidebarOpen(
              !sidebarOpen
            )
          }
          className="text-2xl"
        >

          {sidebarOpen
            ? <FaTimes />
            : <FaBars />}

        </button>
      </div>

      {/* SIDEBAR OVERLAY */}

      {sidebarOpen && (

        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        ></div>

      )}

      {/* SIDEBAR */}

      <div
        className={`fixed top-0 left-0 z-50 h-screen w-[260px] bg-[#081120] border-r border-gray-800 flex flex-col justify-between transition-all duration-300

        ${sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
          }

        md:translate-x-0`}
      >

        <div>

          {/* LOGO */}

          <div className="p-6 text-[28px] font-bold text-green-400 border-b border-gray-800">

            Dasher

          </div>

          {/* MENU */}

          <div className="px-4 py-4 space-y-2">

            {/* DASHBOARD */}

            <Link href="/dashboard">

              <div
                onClick={() =>
                  setSidebarOpen(false)
                }
                className="bg-green-900 p-4 rounded-xl flex items-center gap-3 cursor-pointer"
              >

                <FaShoppingBag />

                <span>
                  Ecommerce
                </span>

              </div>

            </Link>

            {/* PAGES */}

            <div>

              <div
                onClick={() =>
                  setOpenPages(
                    !openPages
                  )
                }
                className="p-4 rounded-xl flex items-center justify-between hover:bg-[#101b2d] cursor-pointer transition"
              >

                <div className="flex items-center gap-3">

                  <FaFile />

                  <span>
                    Pages
                  </span>

                </div>

                <FaChevronDown
                  className={`transition ${openPages
                    ? "rotate-180"
                    : ""
                    }`}
                />

              </div>

              {openPages && (

                <div className="ml-5 mt-2 space-y-2">

                  <Link href="/dashboard/analytics">

                    <div
                      onClick={() =>
                        setSidebarOpen(false)
                      }
                      className="bg-[#101b2d] hover:bg-green-900 transition p-3 rounded-lg cursor-pointer text-sm m-1"
                    >

                      Analytics Page

                    </div>

                  </Link>

                  <Link href="/dashboard/reports">

                    <div
                      onClick={() =>
                        setSidebarOpen(false)
                      }
                      className="bg-[#101b2d] hover:bg-green-900 transition p-3 rounded-lg cursor-pointer text-sm m-1"
                    >

                      Reports Page

                    </div>

                  </Link>

                </div>
              )}
            </div>

            {/* OTHER MENUS */}

            <div className="p-4 rounded-xl flex items-center gap-3 hover:bg-[#101b2d] transition cursor-pointer">

              <FaLock />

              Authentication

            </div>

            <div className="p-4 rounded-xl flex items-center gap-3 hover:bg-[#101b2d] transition cursor-pointer">

              <FaBars />

              Menu Level

            </div>

            <div className="p-4 rounded-xl flex items-center gap-3 hover:bg-[#101b2d] transition cursor-pointer">

              <FaFile />

              Blank

            </div>

          </div>
        </div>

        {/* USER AREA */}

        <div className="border-t border-gray-800 p-5 relative">

          {/* USER BOX */}

          <div
            onClick={() =>
              setShowLogout(
                !showLogout
              )
            }
            className="flex items-center justify-between cursor-pointer bg-[#101b2d] p-3 rounded-xl hover:bg-[#172235] transition"
          >

            <div className="flex items-center gap-3">

              <img
                src={user.picture}
                alt="profile"
                className="w-14 h-14 rounded-full object-cover border-2 border-green-500"
              />

              <div>

                <h2 className="font-semibold text-[16px]">
                  {user.name}
                </h2>

                <p className="text-gray-400 text-sm">
                  User Account
                </p>

              </div>
            </div>

            <FaChevronDown
              className={`transition  ${showLogout
                ? ""
                : "rotate-180"
                }`}
            />

          </div>

          {/* LOGOUT */}

          {showLogout && (

            <div className="mt-3 bg-[#101b2d] rounded-xl overflow-hidden border border-gray-700">

              <button
                onClick={handleLogout}
                className="w-full text-left px-5 py-3 hover:bg-red-600 transition "
              >

                Logout

              </button>

            </div>
          )}
        </div>
      </div>

      {/* MAIN CONTENT */}

      <div className="w-full md:ml-[260px] p-4 sm:p-6 pt-[90px] md:pt-6">

        {children}

      </div>
    </div>
  );
}