import LinkButton from "../../components/ui/LinkButton";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">Error 404</p>
      <h1 className="mt-2 text-3xl font-bold text-brand-800">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist or has been moved.</p>
      <LinkButton to="/" className="mt-6">Back to Home</LinkButton>
    </section>
  );
}