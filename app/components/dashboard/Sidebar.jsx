"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/dashboard", label: "Hero backgrounds" },
    { href: "/dashboard/opinions", label: "Comments & Opinions" },
    { href: "/dashboard/logos", label: "Clients Logos" },
  ];

  return (
    <div className="flex flex-auto min-w-max w-[20%] py-8 px-4 flex-col items-center text-white bg-blueMain">
      <div className="relative p-4">
        <Image src="/logo.png" alt="Logo" width={100} height={100} />
      </div>

      <ul className="flex flex-col items-center gap-8 mt-8 p-4">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={`transition-all duration-300 hover:text-rose-300 hover:font-bold ${
                pathname === href ? "text-rose-400 font-bold" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
