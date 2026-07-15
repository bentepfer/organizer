import { createBox } from "@/lib/actions";

export default function NewBoxPage() {
  return (
    <div className="max-w-md space-y-6">
      <h1 className="text-xl font-semibold text-slate-900">New box</h1>
      <form action={createBox} className="space-y-4">
        <Field label="Name" name="name" required autoFocus placeholder="Kitchen — Winter gear" />
        <Field label="Location" name="location" placeholder="Garage shelf 3" />
        <TextArea label="Description" name="description" placeholder="Notes about this box…" />
        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Create box
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  required,
  autoFocus,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700">{label}</span>
      <input
        type="text"
        name={name}
        required={required}
        autoFocus={autoFocus}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700">{label}</span>
      <textarea
        name={name}
        placeholder={placeholder}
        rows={3}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
      />
    </label>
  );
}
