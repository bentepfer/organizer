import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { boxQrDataUrl, boxUrl } from "@/lib/qr";
import PrintButton from "./print-button";

export default async function PrintBoxPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const box = await prisma.box.findUnique({ where: { code } });
  if (!box) notFound();

  const qr = await boxQrDataUrl(box.code);
  const url = await boxUrl(box.code);

  return (
    <div className="space-y-6">
      <div className="no-print flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900">Print QR sticker</h1>
        <PrintButton />
      </div>

      <div className="flex flex-col items-center gap-3 rounded-lg border border-slate-200 bg-white p-8 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr} alt={`QR code for box ${box.name}`} width={240} height={240} />
        <p className="text-lg font-semibold text-slate-900">{box.name}</p>
        <p className="font-mono text-sm text-slate-500">{box.code}</p>
        <p className="no-print text-xs text-slate-400">{url}</p>
      </div>

      <p className="no-print text-sm text-slate-500">
        Print this page and stick it on the box. Scanning the code opens this box&rsquo;s
        page directly.
      </p>
    </div>
  );
}
