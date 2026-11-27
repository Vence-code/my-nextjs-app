"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const [userEmail, setUserEmail] = useState("");
  const router = useRouter();

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (!savedEmail) {
      router.push("/login");
    } else {
      setUserEmail(savedEmail);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    router.push("/login");
  };

  if (!userEmail) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 max-w-lg mx-auto text-center">
      <span className="inline-block bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">
        User Profile
      </span>

      <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-sm">
        {userEmail.charAt(0).toUpperCase()}
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
        Account Dashboard
      </h1>
      <p className="text-slate-600 mb-8">
        Logged in as <strong className="text-slate-900">{userEmail}</strong>
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/"
          className="bg-slate-100 text-slate-700 font-medium px-6 py-3 rounded-lg hover:bg-slate-200 transition-colors"
        >
          Home Page
        </Link>
        <button
          onClick={handleLogout}
          className="bg-rose-600 text-white font-medium px-6 py-3 rounded-lg shadow-sm hover:bg-rose-700 transition-colors cursor-pointer"
        >
          Log Out
        </button>
      </div>
    </div>
  );
}
