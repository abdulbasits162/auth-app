"use client";

import React, {
  useEffect,
  useState,
} from "react";

export default function UserManagementForm() {

  const [filter,
    setFilter] =
    useState("all");

  const [data,
    setData] =
    useState({
      instagram: [],
      twitter: [],
      facebook: [],
      email: [],
    });

  const [editId,
    setEditId] =
    useState(null);

  const [editData,
    setEditData] =
    useState({
      name: "",
      phone: "",
    });

  const [showPopup,
    setShowPopup] =
    useState(false);

  const [step,
    setStep] =
    useState(1);

  const [newUser,
    setNewUser] =
    useState({
      id: "",
      name: "",
      phone: "",
      category: "",
    });

  // LOAD DATA

  const loadData =
    async () => {

      const res =
        await fetch(
          "/api/users"
        );

      const result =
        await res.json();

      setData(result);
    };

  useEffect(() => {

    loadData();

  }, []);

  // FILTER

  const getData = () => {

    if (filter === "all") {

      return [
        ...data.instagram,
        ...data.email,
        ...data.facebook,
        ...data.twitter,
      ];
    }

    return data[filter] || [];
  };

  // DELETE

  const handleDelete =
    async (id) => {

      const res =
        await fetch(
          `/api/users/${id}`,
          {
            method: "DELETE",
          }
        );

      const result =
        await res.json();

      if (!res.ok) {

        alert(
          result.error
        );

        return;
      }

      alert(
        result.message
      );

      loadData();
    };

  // EDIT

  const handleEdit =
    (user) => {

      setEditId(user.id);

      setEditData({
        name: user.name,
        phone: user.phone,
      });
    };

  // UPDATE

  const handleUpdate =
    async (id) => {

      const res =
        await fetch(
          `/api/users/${id}`,
          {
            method: "PUT",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(
              editData
            ),
          }
        );

      const result =
        await res.json();

      if (!res.ok) {

        alert(
          result.error
        );

        return;
      }

      alert(
        result.message
      );

      setEditId(null);

      loadData();
    };

  // ADD

  const handleAdd =
    async () => {

      if (
        !newUser.id ||
        !newUser.name ||
        !newUser.phone ||
        !newUser.category
      ) {

        alert(
          "All fields required"
        );

        return;
      }

      const res =
        await fetch(
          "/api/users",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              id: Number(
                newUser.id
              ),

              name:
                newUser.name,

              phone:
                newUser.phone,

              category:
                newUser.category,
            }),
          }
        );

      const result =
        await res.json();

      if (!res.ok) {

        alert(result.error);

        return;
      }

      alert("User added");

      resetForm();

      loadData();
    };

  const handleNext = () => {

    setStep((p) => p + 1);
  };

  const resetForm = () => {

    setNewUser({
      id: "",
      name: "",
      phone: "",
      category: "",
    });

    setStep(1);

    setShowPopup(false);
  };

  return (
    <div className="bg-[#101b2d] rounded-3xl p-8 mt-8 overflow-x-auto">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <h1 className="text-3xl font-bold">
          User Management
        </h1>

        <div className="flex gap-3">

          <button
            onClick={() =>
              setShowPopup(true)
            }
            className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl transition"
          >
            Add User
          </button>

          <select
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
            className="bg-[#07111f] border border-gray-700 px-4 py-3 rounded-xl outline-none"
          >
            <option value="all">
              All
            </option>

            <option value="instagram">
              Instagram
            </option>

            <option value="email">
              Email
            </option>

            <option value="facebook">
              Facebook
            </option>

            <option value="twitter">
              Twitter
            </option>
          </select>
        </div>
      </div>

      <table className="w-full border-collapse">

        <thead>

          <tr className="bg-[#07111f]">

            <th className="p-4 text-left">
              ID
            </th>

            <th className="p-4 text-left">
              Name
            </th>

            <th className="p-4 text-left">
              Phone
            </th>

            <th className="p-4 text-left">
              Category
            </th>

            <th className="p-4 text-left">
              Action
            </th>
          </tr>
        </thead>

        <tbody>

          {getData().map(
            (user) => (

              <tr
                key={user.id}
                className="border-b border-gray-800"
              >

                <td className="p-4">
                  {user.id}
                </td>

                <td className="p-4">

                  {editId ===
                    user.id ? (

                    <input
                      value={
                        editData.name
                      }

                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          name:
                            e.target
                              .value,
                        })
                      }

                      className="bg-[#07111f] border border-gray-700 px-3 py-2 rounded-lg"
                    />

                  ) : (
                    user.name
                  )}
                </td>

                <td className="p-4">

                  {editId ===
                    user.id ? (

                    <input
                      value={
                        editData.phone
                      }

                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          phone:
                            e.target
                              .value,
                        })
                      }

                      className="bg-[#07111f] border border-gray-700 px-3 py-2 rounded-lg"
                    />

                  ) : (
                    user.phone
                  )}
                </td>

                <td className="p-4 capitalize">
                  {user.category}
                </td>

                <td className="p-4 flex gap-2">

                  {editId ===
                    user.id ? (

                    <>

                      <button
                        onClick={() =>
                          handleUpdate(
                            user.id
                          )
                        }
                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                      >
                        Save
                      </button>

                      <button
                        onClick={() =>
                          setEditId(
                            null
                          )
                        }
                        className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg"
                      >
                        Cancel
                      </button>
                    </>

                  ) : (

                    <>

                      <button
                        onClick={() =>
                          handleEdit(
                            user
                          )
                        }
                        className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            user.id
                          )
                        }
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>

      {/* POPUP */}

      {showPopup && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

          <div className="bg-[#101b2d] p-8 rounded-3xl w-[90%] max-w-md">

            <h2 className="text-2xl font-bold mb-6">
              Step {step}
            </h2>

            {step === 1 && (

              <input
                placeholder="ID"

                value={newUser.id}

                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    id:
                      e.target.value,
                  })
                }

                className="w-full bg-[#07111f] border border-gray-700 px-4 py-3 rounded-xl outline-none"
              />
            )}

            {step === 2 && (

              <input
                placeholder="Name"

                value={newUser.name}

                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    name:
                      e.target.value,
                  })
                }

                className="w-full bg-[#07111f] border border-gray-700 px-4 py-3 rounded-xl outline-none"
              />
            )}

            {step === 3 && (

              <input
                placeholder="Phone"

                value={newUser.phone}

                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    phone:
                      e.target.value,
                  })
                }

                className="w-full bg-[#07111f] border border-gray-700 px-4 py-3 rounded-xl outline-none"
              />
            )}

            {step === 4 && (

              <select
                value={
                  newUser.category
                }

                onChange={(e) =>
                  setNewUser({
                    ...newUser,
                    category:
                      e.target.value,
                  })
                }

                className="w-full bg-[#07111f] border border-gray-700 px-4 py-3 rounded-xl outline-none"
              >

                <option value="">
                  Select Category
                </option>

                <option value="instagram">
                  Instagram
                </option>

                <option value="email">
                  Email
                </option>

                <option value="facebook">
                  Facebook
                </option>

                <option value="twitter">
                  Twitter
                </option>
              </select>
            )}

            <div className="flex gap-3 mt-6">

              {step < 4 ? (

                <button
                  onClick={
                    handleNext
                  }
                  className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl"
                >
                  Next
                </button>

              ) : (

                <button
                  onClick={
                    handleAdd
                  }
                  className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl"
                >
                  Submit
                </button>
              )}

              <button
                onClick={
                  resetForm
                }
                className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}