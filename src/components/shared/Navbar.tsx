"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SignoutCompo from "./Signout";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
];

/** Public links shown to signed-out visitors (mobile + desktop). */
const authLinks = [
  { label: "Sign In", href: "/signin" },
  { label: "Sign Up", href: "/signup" },
];

function getInitials(name?: string | null) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7a1f2b]">
            <Heart className="h-5 w-5 fill-white text-white" />
          </span>
          <span className="font-bold text-[#2b1416]">WedPlan</span>
        </Link>

        <nav className="hidden gap-2 md:flex">
          {[...navLinks, ...(isPending || session ? [] : authLinks)].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm",
                pathname === link.href
                  ? "bg-rose-100 text-rose-700"
                  : "text-gray-600 hover:bg-gray-100",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <details className="relative md:hidden" open={mobileMenuOpen}>
            <summary
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={(event) => {
                event.preventDefault();
                setMobileMenuOpen((open) => !open);
              }}
              className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </summary>
            {mobileMenuOpen && (
              <nav className="absolute right-0 top-12 z-50 flex min-w-48 flex-col gap-1 rounded-xl border bg-white p-2 shadow-lg">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-rose-50"
                  >
                    {link.label}
                  </Link>
                ))}

                {isPending ? null : session ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-rose-50"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-rose-50"
                    >
                      Profile Settings
                    </Link>
                    <div className="my-1 h-px bg-gray-100" />
                    <SignoutCompo
                      label="Logout"
                      className="rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-rose-50"
                      onDone={() => setMobileMenuOpen(false)}
                    />
                  </>
                ) : (
                  <>
                    <div className="my-1 h-px bg-gray-100" />
                    {authLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "rounded-lg px-3 py-2 text-sm",
                          link.href === "/signup"
                            ? "bg-[#7a1f2b] text-center font-semibold text-white hover:bg-[#661824]"
                            : "text-gray-700 hover:bg-rose-50",
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </>
                )}
              </nav>
            )}
          </details>
          {isPending ? null : session ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <button
                  className="flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm"
                  aria-label="Open profile menu"
                >
                  {session.user.image ? (
                    // Profile image updates as soon as the session refetches
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt=""
                      className="size-7 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-7 items-center justify-center rounded-full bg-rose-100 text-[11px] font-semibold text-rose-700">
                      {getInitials(session.user.name)}
                    </span>
                  )}
                  <span className="max-w-28 truncate font-medium">
                    {session.user.name || "Profile"}
                  </span>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="min-w-52">
                <div className="flex items-center gap-3 px-2 py-2">
                  {session.user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt=""
                      className="size-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-9 items-center justify-center rounded-full bg-rose-100 text-xs font-semibold text-rose-700">
                      {getInitials(session.user.name)}
                    </span>
                  )}
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-sm font-semibold">
                      {session.user.name || "WedPlan user"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {session.user.email}
                    </p>
                  </div>
                </div>

                <DropdownMenuItem>
                  <Link href="/dashboard" className="w-full">
                    Dashboard
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/dashboard/profile" className="w-full">
                    Profile Settings
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem variant="destructive">
                  <SignoutCompo label="Logout" className="w-full text-left" />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/signin"
                className="hidden rounded-full border px-5 py-2 text-sm sm:inline-block"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-[#7a1f2b] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#661824]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
