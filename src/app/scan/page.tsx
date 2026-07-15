import Scanner from "./scanner";
import ManualEntry from "./manual-entry";

export default function ScanPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-slate-900">Scan a box</h1>
      <Scanner />
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="mb-2 text-sm font-medium text-slate-700">
          Or enter the box code printed on the sticker
        </p>
        <ManualEntry />
      </div>
    </div>
  );
}
