"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignIn() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { if (new URLSearchParams(window.location.search).get("created") === "1") setNotice("Your account is ready. Sign in to continue."); }, []);
  const fillDemoAccount = () => {
    setUsername("admin");
    setPassword("1234");
    setError("");
    setNotice("Demo credentials filled. Sign in when you’re ready.");
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const res = await fetch("/api/auth/signin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      if (!res.ok) { setError("That username and password don’t match. Try again."); setLoading(false); return; }
      sessionStorage.setItem("isAuth", "true"); window.dispatchEvent(new Event("authChange")); router.push("/dashboard");
    } catch { setError("We couldn’t connect. Check your connection and try again."); setLoading(false); }
  };
  return <main className="page-shell flex items-start justify-center sm:items-center"><div className="w-full max-w-[460px]">
    <Link href="/" className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#718077] hover:text-[#247553]">← Back to fieldnote</Link>
    <section className="surface px-6 py-7 sm:px-9 sm:py-9">
      <p className="eyebrow">Vendor workspace</p><h1 className="mt-3 text-[29px] font-semibold tracking-[-.045em] text-[#18221d]">Welcome back</h1><p className="mt-2 text-sm leading-6 text-[#718077]">Sign in to pick up where your event team left off.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        {notice && <p role="status" className="rounded-lg border border-[#dce8de] bg-[#f4f8f4] px-3 py-2.5 text-xs text-[#53685a]">{notice}</p>}
        <div><label htmlFor="username" className="mb-2 block text-xs font-semibold text-[#46534a]">Username</label><input id="username" autoComplete="username" type="text" placeholder="Your username" value={username} onChange={(e) => setUsername(e.target.value)} required className="field-control" /></div>
        <div><div className="mb-2 flex items-center justify-between"><label htmlFor="password" className="block text-xs font-semibold text-[#46534a]">Password</label></div><input id="password" autoComplete="current-password" type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} required className="field-control" /></div>
        {error && <p role="alert" className="rounded-lg border border-[#efd8d4] bg-[#fcf4f2] px-3 py-2.5 text-xs text-[#9b4c40]">{error}</p>}
        {!username || !password ? <p id="signin-hint" className="-mt-1 text-xs text-[#849087]">Enter both fields to continue, or fill the demo account below.</p> : null}
        <button type="submit" disabled={!username || !password || loading} aria-describedby={!username || !password ? "signin-hint" : undefined} className="w-full rounded-lg bg-[#247553] py-3 text-sm font-semibold text-white hover:bg-[#1d6044] disabled:cursor-not-allowed disabled:opacity-50">{loading ? "Signing in…" : "Sign in to workspace"}<span className="ml-2">→</span></button>
      </form>
      <div className="mt-6 border-t border-[#edf0ed] pt-5 text-center text-xs text-[#718077]">New to fieldnote? <Link href="/signup" className="font-semibold text-[#247553] hover:text-[#1d6044]">Create an account</Link></div>
      <div className="mt-4 flex flex-col items-center gap-2 text-center">
        <p className="text-[11px] text-[#9aa39c]">Demo access: <span className="font-medium text-[#68736c]">admin</span> / <span className="font-medium text-[#68736c]">1234</span></p>
        <button type="button" onClick={fillDemoAccount} className="text-xs font-semibold text-[#247553] underline-offset-4 hover:underline">Fill demo credentials</button>
      </div>
    </section>
  </div></main>;
}
