import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  if (query) {
    const items = await prisma.item.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { description: { contains: query } },
          { category: { contains: query } },
        ],
      },
      include: { box: true },
      orderBy: { name: "asc" },
    });

    return (
      <div className="space-y-6">
        <SearchBar defaultValue={query} />
        <p className="text-sm text-slate-500">
          {items.length} result{items.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
        </p>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/boxes/${item.box.code}`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 hover:border-blue-300 hover:bg-blue-50"
              >
                <div>
                  <p className="font-medium text-slate-900">
                    {item.name}
                    {item.quantity > 1 ? (
                      <span className="ml-2 text-xs text-slate-500">×{item.quantity}</span>
                    ) : null}
                  </p>
                  {item.category ? (
                    <p className="text-xs text-slate-500">{item.category}</p>
                  ) : null}
                </div>
                <div className="text-right text-sm text-slate-500">
                  <p className="font-medium text-blue-700">{item.box.name}</p>
                  {item.box.location ? <p>{item.box.location}</p> : null}
                </div>
              </Link>
            </li>
          ))}
          {items.length === 0 ? (
            <li className="rounded-lg border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">
              No items match that search.
            </li>
          ) : null}
        </ul>
      </div>
    );
  }

  const boxes = await prisma.box.findMany({
    include: { _count: { select: { items: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <SearchBar defaultValue="" />
      {boxes.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 px-4 py-10 text-center">
          <p className="text-slate-600">No boxes yet.</p>
          <Link
            href="/boxes/new"
            className="mt-3 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Create your first box
          </Link>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {boxes.map((box) => (
            <li key={box.id}>
              <Link
                href={`/boxes/${box.code}`}
                className="block h-full rounded-lg border border-slate-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50"
              >
                <div className="flex items-start justify-between">
                  <p className="font-semibold text-slate-900">{box.name}</p>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-500">
                    {box.code}
                  </span>
                </div>
                {box.location ? (
                  <p className="mt-1 text-sm text-slate-500">{box.location}</p>
                ) : null}
                <p className="mt-2 text-xs text-slate-400">
                  {box._count.items} item{box._count.items === 1 ? "" : "s"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SearchBar({ defaultValue }: { defaultValue: string }) {
  return (
    <form action="/" className="flex gap-2">
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search items across all boxes…"
        className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Search
      </button>
    </form>
  );
}
