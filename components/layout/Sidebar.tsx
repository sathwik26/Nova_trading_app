"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "@/constants/navigation";
import Logo from "../shared/Logo";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="
      hidden
      lg:flex
      fixed
      left-0
      top-0
      h-screen
      w-72
      border-r
      border-white/10
      bg-[#09090B]
      flex-col
      p-6
      z-50
    "
    >
      <Logo />

      <nav className="mt-10 flex flex-col gap-3">
        {navigation.map((item) => {
          const Icon = item.icon;

          const active = pathname.startsWith(item.href);

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all

              ${
                active
                  ? "bg-violet-600 text-white"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }
              `}
            >
              <Icon size={18} />

              {item.title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}