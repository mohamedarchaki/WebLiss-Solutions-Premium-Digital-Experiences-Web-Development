import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 min-h-11";

const variants = {
  primary: "bg-neon text-black hover:bg-ivory",
  secondary:
    "border border-stone/40 text-ivory hover:border-neon hover:text-neon",
};

export default function Button({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}