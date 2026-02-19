
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>Trinity Empire Global Assembly</h2>
      <div>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/bookstore">Book Store</Link>
        <Link href="/sermons">Sermons</Link>
        <Link href="/charity">Charity</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/donate">Give</Link>
      </div>
    </nav>
  );
}
