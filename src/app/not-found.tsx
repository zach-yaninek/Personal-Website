import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="reading-width site-panel">
      <header className="page-heading">
        <h1>Page not found</h1>
      </header>
      <Link href="/" className="text-link font-semibold">
        Back to home
      </Link>
    </div>
  );
}
