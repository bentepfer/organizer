import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateBox } from "@/lib/actions";

export default async function EditBoxPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const box = await prisma.box.findUnique({ where: { code } });
  if (!box) notFound();

  const updateThisBox = updateBox.bind(null, box.code);

  return (
    <div className="max-w-md space-y-6">
      <h1 className="text-xl font-semibold text-slate-900">Edit box</h1>
      <form action={updateThisBox} className="space-y-4">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">Name</span>
          <input
            type="text"
            name="name"
            defaultValue={box.name}
            required
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">Location</span>
          <input
            type="text"
            name="location"
            defaultValue={box.location ?? ""}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">Description</span>
          <textarea
            name="description"
            defaultValue={box.description ?? ""}
            rows={3}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
