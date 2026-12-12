import Link from "next/link";

const stages = ["Arrival logged", "Identity verified", "Setup recorded", "Event closed"];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f5f7f4] pt-[68px]">
      <section className="relative overflow-hidden border-b border-[#e3e8e4] bg-[#f5f7f4]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[.92fr_1.08fr] lg:gap-20 lg:py-28">
          <div className="relative z-10 max-w-[560px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce5de] bg-white px-3 py-1.5 text-xs font-semibold text-[#42614e]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#247553]" />
              FIELD OPERATIONS · VENDOR WORKFLOWS
            </div>
            <h1 className="max-w-[580px] text-[44px] font-semibold leading-[1.04] tracking-[-.055em] text-[#18221d] sm:text-[62px]">A better way to run event day.</h1>
            <p className="mt-6 max-w-[470px] text-[17px] leading-7 text-[#68736c]">One clear record for every vendor arrival, verification, setup, and sign-off. Your team knows what’s done and what needs attention.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/signup" className="rounded-lg bg-[#247553] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1d6044]">Set up your workspace <span aria-hidden="true" className="ml-2">→</span></Link>
              <Link href="/signin" className="rounded-lg border border-[#d8dfd9] bg-white px-5 py-3 text-sm font-semibold text-[#344139] hover:border-[#aebbb1]">Sign in</Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-[13px] text-[#68736c]">
              <span className="flex -space-x-2" aria-hidden="true"><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#f5f7f4] bg-[#dae7dd] text-[10px] font-semibold text-[#345c43]">OP</span><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#f5f7f4] bg-[#e8e6d8] text-[10px] font-semibold text-[#675f3e]">VM</span><span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[#f5f7f4] bg-[#dce5eb] text-[10px] font-semibold text-[#425e6d]">EV</span></span>
              Made for the people keeping things moving
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#e5eee6] blur-2xl" />
            <div className="relative overflow-hidden rounded-[20px] border border-[#dfe6e0] bg-white shadow-[0_24px_70px_rgba(33,53,39,.10)]">
              <div className="flex items-center justify-between border-b border-[#edf0ed] px-6 py-4">
                <div><p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#8a958d]">Today · Saturday, 14 June</p><p className="mt-1 text-sm font-semibold text-[#26342b]">Riverside Market</p></div>
                <span className="rounded-md bg-[#eaf3ed] px-2.5 py-1.5 text-[11px] font-semibold text-[#247553]">LIVE EVENT</span>
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#edf0ed] border-b border-[#edf0ed]">
                <div className="px-5 py-5"><p className="text-[11px] text-[#849087]">Vendors</p><p className="mt-1 text-[26px] font-semibold tracking-[-.04em] text-[#26342b]">24</p></div>
                <div className="px-5 py-5"><p className="text-[11px] text-[#849087]">On site</p><p className="mt-1 text-[26px] font-semibold tracking-[-.04em] text-[#247553]">18</p></div>
                <div className="px-5 py-5"><p className="text-[11px] text-[#849087]">To arrive</p><p className="mt-1 text-[26px] font-semibold tracking-[-.04em] text-[#26342b]">6</p></div>
              </div>
              <div className="px-6 py-5">
                <div className="mb-4 flex items-center justify-between"><p className="text-sm font-semibold text-[#26342b]">Event run sheet</p><span className="text-xs text-[#89948c]">18 of 24 checked in</span></div>
                <div className="space-y-0">
                  {stages.map((stage, index) => <div key={stage} className="flex items-center gap-4 border-t border-[#f0f2f0] py-3.5 first:border-0">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${index < 2 ? "bg-[#247553] text-white" : index === 2 ? "border border-[#93b69e] bg-[#f4f8f4] text-[#247553]" : "bg-[#f0f2f0] text-[#9ba49d]"}`}>{index < 2 ? "✓" : `0${index + 1}`}</span>
                    <div className="flex-1"><p className={`text-sm font-medium ${index < 2 ? "text-[#344139]" : "text-[#78847b]"}`}>{stage}</p><p className="mt-0.5 text-xs text-[#98a199]">{["Arrival photo and location saved", "Customer code confirmed", "Before and after photos", "Final confirmation"][index]}</p></div>
                    <span className={`text-[11px] font-medium ${index < 2 ? "text-[#247553]" : "text-[#9aa39c]"}`}>{index < 2 ? "Complete" : index === 2 ? "Next up" : "Waiting"}</span>
                  </div>)}
                </div>
              </div>
              <div className="flex items-center justify-between bg-[#f8faf8] px-6 py-3.5"><span className="text-xs text-[#718077]">Last update <span className="font-medium text-[#344139]">2 minutes ago</span></span><span className="text-xs font-medium text-[#247553]">View event record →</span></div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-[#e1e7e1] bg-white px-4 py-3 shadow-lg sm:block"><p className="text-[10px] font-semibold uppercase tracking-[.1em] text-[#849087]">Check-in captured</p><p className="mt-1 text-sm font-semibold text-[#344139]">North Gate · 09:42</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[.7fr_1.3fr] md:gap-20">
          <div><p className="eyebrow">A calmer event day</p><h2 className="mt-4 max-w-sm text-3xl font-semibold leading-tight tracking-[-.04em] text-[#18221d]">The details that keep an event on track.</h2></div>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {[
              ["01", "A reliable arrival record", "Capture a check-in photo and location together, so the team has a clear record of who arrived and when."],
              ["02", "Verification at the right time", "Confirm the vendor with a one-time code before the setup work begins."],
              ["03", "Before and after, documented", "Keep setup photos and field notes with the event instead of chasing updates across chats."],
              ["04", "One view of progress", "See the next action and completed steps at a glance, from the first arrival to final sign-off."],
            ].map(([number, title, description]) => <article key={number} className="border-t border-[#dfe5df] py-5 sm:py-6"><p className="text-xs font-semibold tabular-nums text-[#247553]">{number}</p><h3 className="mt-3 text-[16px] font-semibold text-[#26342b]">{title}</h3><p className="mt-2 max-w-[38ch] text-sm leading-6 text-[#738077]">{description}</p></article>)}
          </div>
        </div>
      </section>
      <footer className="border-t border-[#e3e8e4] bg-white"><div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-6 text-xs text-[#849087] sm:flex-row sm:items-center sm:justify-between sm:px-8"><span className="font-semibold tracking-[-.02em] text-[#59665d]">fieldnote / vendors</span><span>Event operations, clearly accounted for.</span></div></footer>
    </main>
  );
}
