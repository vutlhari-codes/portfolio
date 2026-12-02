import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="p-10">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4">That page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block underline">
        Back to home
      </Link>
    </section>
  );
}
