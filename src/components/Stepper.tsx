"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

export default function Stepper() {
  const { checkedIn, eventStarted, setupDone, completed } = useSelector((state: RootState) => state.event);
  const steps = [
    { label: "Check-in", note: "Capture arrival" },
    { label: "Verification", note: "Confirm vendor" },
    { label: "Event setup", note: "Record the work" },
    { label: "Sign-off", note: "Close the event" },
  ];
  const done = [checkedIn, eventStarted, setupDone, completed];
  const current = done.findIndex((isDone) => !isDone);
  const active = current < 0 ? steps.length - 1 : current;

  return <ol className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-4" aria-label="Event progress">
    {steps.map((step, index) => <li key={step.label} className="relative flex items-start gap-3 md:flex-col md:gap-3">
      {index < steps.length - 1 && <span aria-hidden="true" className={`absolute left-[14px] top-7 hidden h-px w-[calc(100%-8px)] md:block ${done[index] ? "bg-[#8ab49a]" : "bg-[#e4e9e4]"}`} />}
      <span className={`relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${done[index] ? "bg-[#247553] text-white" : index === active ? "border border-[#247553] bg-white text-[#247553] ring-4 ring-[#eaf3ed]" : "border border-[#dfe5df] bg-white text-[#9aa39c]"}`} aria-current={index === active ? "step" : undefined}>{done[index] ? "✓" : `0${index + 1}`}</span>
      <span><span className={`block text-[13px] font-semibold ${done[index] || index === active ? "text-[#344139]" : "text-[#909b93]"}`}>{step.label}</span><span className="mt-1 block text-[11px] text-[#89948c]">{done[index] ? "Completed" : index === active ? "Up next" : step.note}</span></span>
    </li>)}
  </ol>;
}
