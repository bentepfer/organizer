"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ManualEntry() {
  const router = useRouter();
  const [code, setCode] = useState("");

  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const trimmed = code.trim();
        if (trimmed) router.push(`/boxes/${trimmed.toUpperCase()}`);
      }}
    >
      <input
        value={code}
        onChange={(event) => setCode(event.target.value)}
        placeholder="e.g. 7K4QRT"
        className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm uppercase shadow-sm focus:border-blue-500 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Go
      </button>
    </form>
  );
}
