"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { startEvent } from "@/store/eventSlice";
import { RootState } from "@/store/store";

export default function OTPPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { hydrated, checkedIn, eventStarted } = useSelector((state: RootState) => state.event);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hydrated) return;
    if (sessionStorage.getItem("isAuth") !== "true") router.replace("/signin");
    else if (!checkedIn || (eventStarted && !loading)) router.replace("/dashboard");
  }, [hydrated, checkedIn, eventStarted, loading, router]);

  const verifyOtp = async () => {
    if (otp.length !== 6 || loading) return;

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "That code could not be verified. Try again.");
        setLoading(false);
        return;
      }

      dispatch(startEvent());
      router.push("/setup");
    } catch (error) {
      console.error("OTP verification failed:", error);
      setError("We couldn’t connect. Check your connection and try again.");
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && otp.length === 6) {
      verifyOtp();
    }
  };

  return (
    <main className="page-shell flex items-start justify-center sm:items-center">
      <div className="surface p-6 sm:p-8 w-full max-w-md">
        {/* Icon */}
        <div className="w-16 h-16 bg-[#eaf3ed] rounded-xl flex items-center justify-center mb-6 mx-auto shadow-md">
          <span className="text-4xl">02</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-semibold tracking-[-.04em] text-center text-[#18221d] mb-2">Verify OTP</h1>

        {/* Subheading */}
        <p className="text-[#718077] text-center mb-8">
          Enter the OTP sent to the customer to verify and proceed with setup
        </p>

        {/* OTP Input */}
        <div className="mb-6">
          <label htmlFor="verification-code" className="block text-sm font-semibold text-gray-700 mb-3">One-Time Password</label>
          <input
            id="verification-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); setError(""); }}
            onKeyDown={handleKeyDown}
            maxLength={6}
            className="w-full px-4 py-4 border border-[#d8dfd9] rounded-lg focus:ring-2 focus:ring-[#247553] focus:border-transparent transition text-2xl font-bold text-center tracking-widest bg-gray-50"
          />
          <p className="text-xs text-gray-500 mt-2">Enter the 6-digit code</p>
        </div>
        {error && <p role="alert" className="mb-5 rounded-lg border border-[#efd8d4] bg-[#fcf4f2] px-3 py-2.5 text-xs text-[#9b4c40]">{error}</p>}

        {/* Demo Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6 text-xs text-blue-900">
          <p className="font-semibold mb-1">Demo Mode:</p>
          <p>Use OTP: <span className="font-mono font-bold">123456</span></p>
        </div>

        {/* Verify Button */}
        <button
          onClick={verifyOtp}
          disabled={!otp || otp.length !== 6 || loading}
          className="w-full bg-[#247553] text-white py-4 rounded-lg font-semibold text-sm hover:bg-[#1d6044] disabled:opacity-50 transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span aria-hidden="true" className="animate-pulse">•••</span>
              Verifying...
            </>
          ) : (
            <>
              <span>✓</span>
              Verify & Continue
            </>
          )}
        </button>

        {/* Info */}
        <p className="text-center text-gray-600 text-xs mt-6">
          Your code is used only to confirm this vendor handover.
        </p>
      </div>
    </main>
  );
}
