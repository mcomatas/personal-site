import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold text-head">Not found</h1>
      <p className="text-dim">That page doesn&apos;t exist.</p>
      <Link href="/" className="text-accent underline underline-offset-4">Back home</Link>
    </div>
  );
}
