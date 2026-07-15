"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const SCANNER_ELEMENT_ID = "qr-scanner-view";

function extractBoxPath(decodedText: string): string | null {
  try {
    const url = new URL(decodedText);
    const match = url.pathname.match(/\/boxes\/([A-Za-z0-9]+)/);
    if (match) return `/boxes/${match[1].toUpperCase()}`;
    return null;
  } catch {
    if (/^[A-Za-z0-9]{3,12}$/.test(decodedText)) {
      return `/boxes/${decodedText.toUpperCase()}`;
    }
    return null;
  }
}

export default function Scanner() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "starting" | "running">("idle");

  useEffect(() => {
    let cancelled = false;
    let scanner: import("html5-qrcode").Html5Qrcode | null = null;

    async function start() {
      setStatus("starting");
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (cancelled || !containerRef.current) return;

        scanner = new Html5Qrcode(SCANNER_ELEMENT_ID);
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 240, height: 240 } },
          (decodedText) => {
            const path = extractBoxPath(decodedText.trim());
            if (path) {
              scanner?.stop().catch(() => {});
              router.push(path);
            }
          },
          undefined,
        );
        if (!cancelled) setStatus("running");
      } catch {
        if (!cancelled) {
          setError(
            "Couldn't access the camera. Check permissions, or enter the code below.",
          );
          setStatus("idle");
        }
      }
    }

    start();

    return () => {
      cancelled = true;
      if (scanner) {
        scanner
          .stop()
          .then(() => scanner?.clear())
          .catch(() => {});
      }
    };
  }, [router]);

  return (
    <div className="space-y-2">
      <div
        id={SCANNER_ELEMENT_ID}
        ref={containerRef}
        className="overflow-hidden rounded-lg border border-slate-200 bg-black"
      />
      {status === "starting" ? (
        <p className="text-sm text-slate-500">Starting camera…</p>
      ) : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
