import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-5 justify-center items-center h-screen bg-amber-50">
      <Link href="/register">
        <button className="bg-black text-white p-3 rounded cursor-pointer">
          Register
        </button>
      </Link>

      <Link href="/login">
        <button className="bg-black text-white p-3 rounded cursor-pointer">
          Login
        </button>
      </Link>
    </div>
  );
}