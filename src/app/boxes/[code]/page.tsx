import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { boxQrDataUrl } from "@/lib/qr";
import { createItem, deleteItem, updateItem } from "@/lib/actions";
import DeleteBoxButton from "./delete-box-button";

export default async function BoxPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const box = await prisma.box.findUnique({
    where: { code },
    include: { items: { orderBy: { name: "asc" } } },
  });

  if (!box) notFound();

  const qr = await boxQrDataUrl(box.code);
  const createItemForBox = createItem.bind(null, box.code);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-slate-900">{box.name}</h1>
            <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-500">
              {box.code}
            </span>
          </div>
          {box.location ? (
            <p className="mt-1 text-sm text-slate-600">📍 {box.location}</p>
          ) : null}
          {box.description ? (
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
              {box.description}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link href={`/boxes/${box.code}/edit`} className="text-blue-600 hover:underline">
              Edit box
            </Link>
            <Link href={`/boxes/${box.code}/print`} className="text-blue-600 hover:underline">
              Print QR sticker
            </Link>
            <DeleteBoxButton code={box.code} />
          </div>
        </div>
        <Link href={`/boxes/${box.code}/print`} className="shrink-0 self-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qr}
            alt={`QR code for box ${box.name}`}
            width={120}
            height={120}
            className="rounded-md border border-slate-200"
          />
        </Link>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Items ({box.items.length})
        </h2>

        <ul className="space-y-2">
          {box.items.map((item) => (
            <li key={item.id} className="rounded-lg border border-slate-200 bg-white">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3">
                  <div>
                    <span className="font-medium text-slate-900">{item.name}</span>
                    {item.quantity > 1 ? (
                      <span className="ml-2 text-xs text-slate-500">×{item.quantity}</span>
                    ) : null}
                    {item.category ? (
                      <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-500">
                        {item.category}
                      </span>
                    ) : null}
                    {item.description ? (
                      <p className="mt-0.5 text-xs text-slate-500">{item.description}</p>
                    ) : null}
                  </div>
                  <span className="text-xs text-slate-400 group-open:hidden">Edit ▾</span>
                  <span className="hidden text-xs text-slate-400 group-open:inline">Close ▴</span>
                </summary>
                <div className="border-t border-slate-100 px-4 py-3">
                  <form
                    action={updateItem.bind(null, item.id, box.code)}
                    className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                  >
                    <input
                      name="name"
                      defaultValue={item.name}
                      required
                      placeholder="Name"
                      className="col-span-2 rounded-md border border-slate-300 px-2 py-1.5 text-sm sm:col-span-1"
                    />
                    <input
                      name="category"
                      defaultValue={item.category ?? ""}
                      placeholder="Category"
                      className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <input
                      name="quantity"
                      type="number"
                      min={1}
                      defaultValue={item.quantity}
                      placeholder="Qty"
                      className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                    />
                    <input
                      name="description"
                      defaultValue={item.description ?? ""}
                      placeholder="Notes"
                      className="col-span-2 rounded-md border border-slate-300 px-2 py-1.5 text-sm sm:col-span-4"
                    />
                    <div className="col-span-2 flex gap-2 sm:col-span-4">
                      <button
                        type="submit"
                        className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                      >
                        Save
                      </button>
                      <button
                        type="submit"
                        formAction={deleteItem.bind(null, item.id, box.code)}
                        className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete item
                      </button>
                    </div>
                  </form>
                </div>
              </details>
            </li>
          ))}
          {box.items.length === 0 ? (
            <li className="rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
              No items in this box yet.
            </li>
          ) : null}
        </ul>
      </section>

      <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Add item
        </h2>
        <form action={createItemForBox} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <input
            name="name"
            required
            placeholder="Name"
            className="col-span-2 rounded-md border border-slate-300 px-2 py-2 text-sm sm:col-span-1"
          />
          <input
            name="category"
            placeholder="Category"
            className="rounded-md border border-slate-300 px-2 py-2 text-sm"
          />
          <input
            name="quantity"
            type="number"
            min={1}
            defaultValue={1}
            placeholder="Qty"
            className="rounded-md border border-slate-300 px-2 py-2 text-sm"
          />
          <input
            name="description"
            placeholder="Notes"
            className="col-span-2 rounded-md border border-slate-300 px-2 py-2 text-sm sm:col-span-4"
          />
          <button
            type="submit"
            className="col-span-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 sm:col-span-4"
          >
            Add item
          </button>
        </form>
      </section>
    </div>
  );
}
