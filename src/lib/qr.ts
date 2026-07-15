import QRCode from "qrcode";
import { headers } from "next/headers";

export async function boxUrl(code: string): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}/boxes/${code}`;
}

export async function boxQrDataUrl(code: string): Promise<string> {
  const url = await boxUrl(code);
  return QRCode.toDataURL(url, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 320,
  });
}
