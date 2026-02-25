"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/",          label: "タスク管理" },
  { href: "/earnings",  label: "収入管理"   },
  { href: "/calendar",  label: "カレンダー" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-48 shrink-0 bg-white border-r border-gray-100 min-h-screen flex flex-col p-5">
      {/* Branding */}
      <div className="mb-8">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 mb-3 flex items-center justify-center">
          <span className="text-white text-xs font-bold select-none">IT</span>
        </div>
        <h1 className="text-sm font-bold text-gray-800 leading-snug">
          副業収益<br />タスク管理
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {NAV.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Date footer */}
      <p className="text-xs text-gray-300 font-mono mt-auto">
        {new Date().toLocaleDateString("ja-JP")}
      </p>
    </aside>
  );
}
