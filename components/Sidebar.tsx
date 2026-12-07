"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Monitoring RDF", href: "/monitoring" },
  { name: "Data Logger", href: "/data-logger" },
  { name: "Alarm & Notifikasi", href: "/alarm" },
  { name: "RTC & MicroSD", href: "/rtc-sd" },
  { name: "Pengaturan", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-industrial-blue text-white p-2 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰ Menu
      </button>
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-industrial-blue text-white p-4 z-40 transform transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <h1 className="text-xl font-bold mb-8 mt-12 md:mt-0">RDF Monitoring</h1>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2 rounded transition-colors ${
                pathname === item.href
                  ? "bg-white text-industrial-blue font-semibold"
                  : "hover:bg-blue-800"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
