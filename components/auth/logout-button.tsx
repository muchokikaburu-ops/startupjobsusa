"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() =>
        signOut({
          callbackUrl: "/login",
        })
      }
      className="rounded-md bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700"
    >
      Sign Out
    </button>
  );
}