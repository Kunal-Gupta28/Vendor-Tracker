"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const passwordMatch = password === confirmPassword && confirmPassword !== "";
  const valid = Boolean(username && password && passwordMatch);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!valid) return; setError(""); setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      const data = await res.json();
      if (!res.ok) { setError(data.message || "We couldn’t create your account. Try again."); setLoading(false); return; }
      router.push("/signin?created=1");
    } catch { setError("We couldn’t connect. Check your connection and try again."); setLoading(false); }
  };
  return <main className="page-shell flex items-start justify-center sm:items-center"><div className="w-full max-w-[460px]">
    <Link href="/" className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#718077] hover:text-[#247553]">← Back to fieldnote</Link>
    <section className="surface px-6 py-7 sm:px-9 sm:py-9">
      <p className="eyebrow">Get started</p><h1 className="mt-3 text-[29px] font-semibold tracking-[-.045em] text-[#18221d]">Create your account</h1><p className="mt-2 text-sm leading-6 text-[#718077]">Set up access for your vendor operations workspace.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div><label htmlFor="username" className="mb-2 block text-xs font-semibold text-[#46534a]">Username</label><input id="username" autoComplete="username" minLength={3} maxLength={32} type="text" placeholder="Choose a username" value={username} onChange={(e) => setUsername(e.target.value)} required className="field-control" /></div>
        <div><label htmlFor="password" className="mb-2 block text-xs font-semibold text-[#46534a]">Password</label><input id="password" autoComplete="new-password" minLength={8} type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required className="field-control" /></div>
        <div><label htmlFor="confirmPassword" className="mb-2 block text-xs font-semibold text-[#46534a]">Confirm password</label><input id="confirmPassword" autoComplete="new-password" type="password" placeholder="Enter your password again" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="field-control" />{confirmPassword && <p className={`mt-2 text-xs ${passwordMatch ? "text-[#247553]" : "text-[#9b4c40]"}`}>{passwordMatch ? "Passwords match" : "Passwords don’t match yet"}</p>}</div>
        {error && <p role="alert" className="rounded-lg border border-[#efd8d4] bg-[#fcf4f2] px-3 py-2.5 text-xs text-[#9b4c40]">{error}</p>}
        <button type="submit" disabled={!valid || loading} className="w-full rounded-lg bg-[#247553] py-3 text-sm font-semibold text-white hover:bg-[#1d6044] disabled:cursor-not-allowed disabled:opacity-50">{loading ? "Creating account…" : "Create account"}<span className="ml-2">→</span></button>
      </form>
      <div className="mt-6 border-t border-[#edf0ed] pt-5 text-center text-xs text-[#718077]">Already have an account? <Link href="/signin" className="font-semibold text-[#247553] hover:text-[#1d6044]">Sign in</Link></div>
    </section>
  </div></main>;
}
