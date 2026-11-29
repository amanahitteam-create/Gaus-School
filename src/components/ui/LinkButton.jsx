import { Link } from "react-router-dom";

const styles = {
  gold: "bg-gold-500 text-brand-900 hover:bg-gold-400",
  white: "bg-white text-brand-800 hover:bg-cream",
  green: "bg-brand-700 text-white hover:bg-brand-800",
};

export default function LinkButton({ to, variant = "green", children, className = "" }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}