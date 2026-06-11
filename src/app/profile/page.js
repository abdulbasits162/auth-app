"use client";

import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("user")
    );

    setUser(data);
  }, []);

  if (!user) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-amber-50">
      <img
        src={user.picture}
        alt="profile"
        className="w-100 h-80  "
      />
    </div>
  );
}