"use client";

import { deleteBox } from "@/lib/actions";

export default function DeleteBoxButton({ code }: { code: string }) {
  return (
    <form
      action={deleteBox.bind(null, code)}
      onSubmit={(event) => {
        if (!confirm("Delete this box and all its items? This can't be undone.")) {
          event.preventDefault();
        }
      }}
    >
      <button type="submit" className="text-red-600 hover:underline">
        Delete box
      </button>
    </form>
  );
}
