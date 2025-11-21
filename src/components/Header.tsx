import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          RiseNetApp
        </Link>
        <nav className="flex gap-6">
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/auth/signin" className="hover:underline">
            Sign In
          </Link>
          <Link href="/auth/signup" className="hover:underline">
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}
