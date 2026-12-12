"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => setIsLoggedIn(sessionStorage.getItem("isAuth") === "true");
    checkAuth();
    const onStorage = (event: StorageEvent) => { if (event.key === "isAuth") checkAuth(); };
    window.addEventListener("storage", onStorage);
    window.addEventListener("authChange", checkAuth);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("authChange", checkAuth);
    };
  }, [pathname]);

  const handleLogout = () => {
    sessionStorage.removeItem("isAuth");
    setIsLoggedIn(false);
    window.dispatchEvent(new Event("authChange"));
    router.push("/signin");
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#e3e8e4] bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <Link href="/" className="group flex items-center gap-3" aria-label="Fieldnote home">
          <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#247553] text-sm font-bold text-white">F</span>
          <span className="text-[17px] font-semibold tracking-[-0.04em] text-[#18221d]">fieldnote<span className="ml-1 text-[#849087]">/ vendors</span></span>
        </Link>
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className={`hidden rounded-lg px-3 py-2 text-sm font-medium sm:block ${pathname === "/dashboard" ? "text-[#247553]" : "text-[#68736c] hover:text-[#18221d]"}`}>Operations</Link>
              <span className="hidden h-5 w-px bg-[#e3e8e4] sm:block" />
              <span className="text-sm font-medium text-[#68736c]">Vendor account</span>
              <button onClick={handleLogout} className="rounded-lg border border-[#dce3dd] px-3.5 py-2 text-sm font-semibold text-[#344139] hover:bg-[#f5f7f4]">Sign out</button>
            </>
          ) : (
            <>
              <Link href="/signin" className="px-3 py-2 text-sm font-semibold text-[#344139] hover:text-[#247553]">Sign in</Link>
              <Link href="/signup" className="rounded-lg bg-[#247553] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d6044]">Create account</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
