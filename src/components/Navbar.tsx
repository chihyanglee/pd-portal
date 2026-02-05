"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "儀表板" },
  { href: "/products", label: "產品" },
  { href: "/apps", label: "應用程式" },
  { href: "/releases", label: "版本發布" },
  { href: "/compatibility", label: "相容性" },
  { href: "/security", label: "安全性" },
  { href: "/docs", label: "文件" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center">
          <Link href="/" className="font-semibold text-lg mr-8">
            產品入口網站
          </Link>
          <div className="flex gap-6">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-foreground",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
