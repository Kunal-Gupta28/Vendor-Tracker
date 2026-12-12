"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import Stepper from "@/components/Stepper";
import { RootState } from "@/store/store";

export default function Dashboard() {
  const router = useRouter();
  const [otpError, setOtpError] = useState("");
  const { checkedIn, eventStarted, setupDone, completed } = useSelector((state: RootState) => state.event);
  useEffect(() => { if (!sessionStorage.getItem("isAuth")) router.push("/signin"); }, [router]);

  const currentStage = completed ? 4 : setupDone ? 4 : eventStarted ? 3 : checkedIn ? 2 : 1;
  const status = completed ? "Event closed" : setupDone ? "Ready to close" : eventStarted ? "Setup in progress" : checkedIn ? "Arrival recorded" : "Awaiting arrival";
  const triggerOTP = async () => {
    setOtpError("");
    try {
      const res = await fetch("/api/otp", { method: "GET", headers: { "Content-Type": "application/json" } });
      if (!res.ok) {
        const result = await res.json().catch(() => null);
        setOtpError(result?.message || "Could not send the verification code. Try again.");
        return;
      }
      router.push("/otp");
    } catch (error) {
      console.error("OTP trigger error:", error);
      setOtpError("We couldn’t connect. Check your connection and try again.");
    }
  };

  const actions = [
    { number: "01", label: checkedIn ? "Arrival recorded" : "Record vendor arrival", detail: checkedIn ? "Photo and location saved" : "Photo and location check-in", href: "/check-in", enabled: !checkedIn },
    { number: "02", label: eventStarted ? "Vendor verified" : "Verify vendor", detail: eventStarted ? "Code confirmed" : "Send a one-time code", href: "", enabled: checkedIn && !eventStarted },
    { number: "03", label: setupDone ? "Setup documented" : "Document setup", detail: setupDone ? "Before and after photos saved" : "Add photos and field notes", href: "/setup", enabled: eventStarted && !setupDone },
    { number: "04", label: completed ? "Event closed" : "Close event", detail: completed ? "Final confirmation recorded" : "Confirm handover with a code", href: "/complete", enabled: setupDone && !completed },
  ];

  return (
    <main className="page-shell">
      <div className="page-container">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="eyebrow">Operations workspace</p><h1 className="mt-3 text-3xl font-semibold tracking-[-.045em] text-[#18221d] sm:text-[38px]">Event overview</h1><p className="mt-2 text-sm text-[#718077]">A clear view of today’s vendor workflow.</p></div>
          <div className="flex items-center gap-3 rounded-xl border border-[#e2e8e2] bg-white px-4 py-3"><span className="h-2 w-2 rounded-full bg-[#247553]"/><div><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-[#8a958d]">Current status</p><p className="mt-0.5 text-sm font-semibold text-[#344139]">{status}</p></div></div>
        </div>

        <section className="surface overflow-hidden" aria-labelledby="progress-heading">
          <div className="flex flex-col justify-between gap-2 border-b border-[#edf0ed] px-5 py-5 sm:flex-row sm:items-center sm:px-7"><div><h2 id="progress-heading" className="text-[15px] font-semibold text-[#26342b]">Vendor workflow</h2><p className="mt-1 text-xs text-[#849087]">Four checkpoints from arrival to sign-off</p></div><span className="text-xs font-medium tabular-nums text-[#68736c]">Step {currentStage} of 4</span></div>
          <div className="px-4 py-6 sm:px-7 sm:py-8"><Stepper /></div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Event summary">
          {[
            { label: "Arrival check-in", value: checkedIn ? "Recorded" : "Not started", meta: checkedIn ? "Location and photo captured" : "Waiting for vendor arrival", done: checkedIn },
            { label: "Setup evidence", value: setupDone ? "On file" : eventStarted ? "In progress" : "Not started", meta: setupDone ? "Before and after photos saved" : "Available after verification", done: setupDone },
            { label: "Final sign-off", value: completed ? "Complete" : "Pending", meta: completed ? "Event record closed" : "Requires setup completion", done: completed },
          ].map((item) => <article key={item.label} className="rounded-xl border border-[#e2e8e2] bg-white px-5 py-5"><div className="flex items-center justify-between"><p className="text-xs font-medium text-[#77837a]">{item.label}</p><span className={`h-2 w-2 rounded-full ${item.done ? "bg-[#247553]" : "bg-[#c9d1ca]"}`} /></div><p className="mt-3 text-xl font-semibold tracking-[-.035em] text-[#26342b]">{item.value}</p><p className="mt-1 text-xs text-[#89948c]">{item.meta}</p></article>)}
        </section>

        <section className="mt-8 overflow-hidden rounded-[18px] border border-[#e2e8e2] bg-white" aria-labelledby="actions-heading">
          <div className="border-b border-[#edf0ed] px-5 py-5 sm:px-7"><h2 id="actions-heading" className="text-[15px] font-semibold text-[#26342b]">Next actions</h2><p className="mt-1 text-xs text-[#849087]">Continue the workflow in order. Completed steps stay on the event record.</p></div>
          {otpError && <p role="alert" className="border-b border-[#f1dcda] bg-[#fcf4f2] px-5 py-3 text-xs text-[#9b4c40] sm:px-7">{otpError}</p>}
          <div className="divide-y divide-[#edf0ed]">
            {actions.map((action) => <div key={action.number} className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-semibold ${action.enabled ? "bg-[#eaf3ed] text-[#247553]" : "bg-[#f2f4f2] text-[#9aa39c]"}`}>{action.number}</span>
              <div className="flex-1"><p className={`text-sm font-semibold ${action.enabled ? "text-[#26342b]" : "text-[#89948c]"}`}>{action.label}</p><p className="mt-1 text-xs text-[#89948c]">{action.detail}</p></div>
              {action.enabled ? (action.href ? <Link href={action.href} className="inline-flex items-center justify-center rounded-lg bg-[#247553] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1d6044]">Continue <span className="ml-2">→</span></Link> : <button onClick={triggerOTP} className="rounded-lg bg-[#247553] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1d6044]">Send code <span className="ml-2">→</span></button>) : <span className="text-xs font-medium text-[#a0a9a2]">{action.number === "01" && checkedIn || action.number === "02" && eventStarted || action.number === "03" && setupDone || action.number === "04" && completed ? "Complete" : "Locked"}</span>}
            </div>)}
          </div>
        </section>
        <p className="mt-5 text-center text-[11px] text-[#9aa39c]">Changes are recorded as you move through each checkpoint.</p>
      </div>
    </main>
  );
}
