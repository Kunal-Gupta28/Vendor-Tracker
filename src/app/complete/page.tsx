'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { completeEvent } from '@/store/eventSlice';
import { RootState } from '@/store/store';

export default function Complete() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { hydrated, setupDone, completed } = useSelector((state: RootState) => state.event);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!hydrated) return;
    if (sessionStorage.getItem('isAuth') !== 'true') router.replace('/signin');
    else if (!setupDone || completed) router.replace('/dashboard');
  }, [hydrated, setupDone, completed, router]);

  const complete = async () => {
    if (otp.length !== 6 || loading) return;

    setLoading(true);
    try {
      const response = await fetch('/api/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || 'That code could not be verified. Try again.');
        setLoading(false);
        return;
      }
      dispatch(completeEvent());
      router.push('/dashboard');
    } catch (error) {
      console.error('Completion error:', error);
      setError('We couldn’t connect. Check your connection and try again.');
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && otp.length === 6) {
      complete();
    }
  };

  return (
    <main className="page-shell flex items-start justify-center sm:items-center">
      <div className="surface p-6 sm:p-8 w-full max-w-md text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-[#eaf3ed] rounded-full flex items-center justify-center mb-6 mx-auto shadow-md">
          <span className="text-5xl">04</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-semibold tracking-[-.04em] text-[#18221d] mb-2">Confirm event completion</h1>

        {/* Subheading */}
        <p className="text-[#718077] mb-8">
          Enter the final OTP to close the event and confirm completion
        </p>

        {/* OTP Input */}
        <div className="mb-6 text-left">
          <label htmlFor="final-code" className="block text-sm font-semibold text-gray-700 mb-3">Final OTP</label>
          <input
            id="final-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "").slice(0, 6)); setError(''); }}
            onFocus={() => setError('')}
            onKeyDown={handleKeyPress}
            maxLength={6}
            className="w-full border border-[#d8dfd9] rounded-lg px-4 py-4 focus:ring-2 focus:ring-green-500 focus:border-transparent transition text-2xl font-bold text-center tracking-widest bg-gray-50"
          />
          <p className="text-xs text-gray-500 mt-2">Enter the 6-digit code to complete</p>
        </div>
        {error && <p role="alert" className="mb-5 rounded-lg border border-[#efd8d4] bg-[#fcf4f2] px-3 py-2.5 text-left text-xs text-[#9b4c40]">{error}</p>}

        {/* Demo Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6 text-xs text-blue-900">
          <p className="font-semibold mb-1">Demo Mode:</p>
          <p>Use OTP: <span className="font-mono font-bold">123456</span></p>
        </div>

        {/* Complete Button */}
        <button
          onClick={complete}
          disabled={!otp || otp.length !== 6 || loading}
          className="w-full bg-[#247553] text-white py-4 rounded-lg font-semibold text-sm hover:bg-[#1d6044] disabled:opacity-50 transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span aria-hidden="true" className="animate-pulse">•••</span>
              Completing...
            </>
          ) : (
            <>
              <span>✓</span>
              Complete Event
            </>
          )}
        </button>

        {/* Info */}
        <p className="text-center text-gray-600 text-xs mt-6">
          ✓ Once completed, the event will be marked as finished in your dashboard
        </p>
      </div>
    </main>
  );
}
