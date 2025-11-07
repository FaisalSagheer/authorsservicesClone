import Link from "next/link";

export default function Navbar() {
  const navLinks = ["Home", "About", "Services", "Contact"];

  return (
    <nav className="w-full border border-b shadow ">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-y-2 items-center justify-between py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">
          <Link href="/">MyLogo</Link>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link}
              href={`/${link.toLowerCase()}`}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              {link}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
