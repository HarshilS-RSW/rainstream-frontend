import Link from "@/components/ui/NavLink";

export default function NotFound() {
  return (
    <div className="rsw-status">
      <h1>Page not found</h1>
      <Link href="/">
        Back to home
      </Link>
    </div>
  );
}
