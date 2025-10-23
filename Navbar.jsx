import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { text: "Trang chủ", href: "#home" },
    { text: "Giới thiệu", href: "#about" },
    { text: "Kỹ năng", href: "#skills" },
    { text: "Dự án", href: "#projects" },
    { text: "Liên hệ", href: "#contact" }
  ];

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">
          <span className="text-blue-600">Khánh Nhi</span>
        </div>

        <div className="hidden md:flex space-x-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link text-gray-700 hover:text-blue-600 font-medium">
              {l.text}
            </a>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>

        {open && (
          <div className="absolute right-4 top-16 bg-white shadow-lg rounded-lg py-2 px-4 md:hidden">
            {links.map(l => (
              <a key={l.href} href={l.href} className="block py-2 text-gray-700">
                {l.text}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
