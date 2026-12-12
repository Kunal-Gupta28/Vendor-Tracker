'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { finishSetup } from '@/store/eventSlice';
import { RootState } from '@/store/store';
import Image from 'next/image';

export default function Setup() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { hydrated, eventStarted, setupDone } = useSelector((state: RootState) => state.event);

  const [preSetupPhoto, setPreSetupPhoto] = useState<File | null>(null);
  const [postSetupPhoto, setPostSetupPhoto] = useState<File | null>(null);
  const [preSetupPreview, setPreSetupPreview] = useState<string | null>(null);
  const [postSetupPreview, setPostSetupPreview] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!hydrated) return;
    if (sessionStorage.getItem('isAuth') !== 'true') router.replace('/signin');
    else if (!eventStarted || (setupDone && !loading)) router.replace('/dashboard');
  }, [hydrated, eventStarted, setupDone, loading, router]);

  useEffect(() => {
    if (!preSetupPhoto) { setPreSetupPreview(null); return; }
    const url = URL.createObjectURL(preSetupPhoto);
    setPreSetupPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [preSetupPhoto]);

  useEffect(() => {
    if (!postSetupPhoto) { setPostSetupPreview(null); return; }
    const url = URL.createObjectURL(postSetupPhoto);
    setPostSetupPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [postSetupPhoto]);

  const handlePhotoChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<File | null>>
  ) => {
    const file = e.target.files?.[0] || null;
    setError('');
    if (!file) { setter(null); return; }
    if (!file.type.startsWith('image/')) {
      setter(null);
      e.target.value = '';
      setError('Choose an image file for both setup photos.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setter(null);
      e.target.value = '';
      setError('Each setup photo must be smaller than 10 MB.');
      return;
    }
    setter(file);
  };

  const handleSubmit = async () => {
    if (!preSetupPhoto || !postSetupPhoto || loading) return;

    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('preSetupPhoto', preSetupPhoto);
      formData.append('postSetupPhoto', postSetupPhoto);
      formData.append('notes', notes);

      const res = await fetch('/api/setup', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const result = await res.json().catch(() => null);
        setError(result?.message || 'Setup upload failed. Try again.');
        setLoading(false);
        return;
      }

      dispatch(finishSetup());
      router.push('/complete');
    } catch (error) {
      console.error('Setup error:', error);
      setError('We couldn’t connect. Check your connection and try again.');
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-[-.04em] text-[#18221d] mb-2">Event Setup</h1>
          <p className="text-[#718077] text-base">Upload setup photos and add notes for completion</p>
        </div>

        {/* Main Card */}
        <div className="surface p-6 sm:p-8">
          {/* Pre-Setup Section */}
          <div className="mb-10">
            <label htmlFor="pre-setup-input" className="block text-sm font-semibold text-[#344139] mb-4">
              <span className="mr-2">01</span>Pre-Setup Photo
            </label>
            <p className="text-sm text-gray-600 mb-4">Take a photo before beginning the setup</p>

            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoChange(e, setPreSetupPhoto)}
                className="hidden"
                id="pre-setup-input"
              />
              <label
                htmlFor="pre-setup-input"
                className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
                  preSetupPhoto
                    ? "border-green-300 bg-green-50"
                    : "border-[#cddbd0] hover:border-[#247553] hover:bg-[#f4f8f4]"
                }`}
              >
                <span className="text-3xl mb-2 block">{preSetupPhoto ? "✓" : "＋"}</span>
                <p className="font-semibold text-gray-900">
                  {preSetupPhoto ? preSetupPhoto.name : "Click to upload photo"}
                </p>
              </label>
            </div>

            {preSetupPhoto && preSetupPreview && (
              <div className="mt-4">
                <Image
                  src={preSetupPreview}
                  alt="Pre-setup preview"
                  width={1200}
                  height={400}
                  unoptimized
                  className="h-40 w-full rounded-xl object-cover shadow-md"
                />
              </div>
            )}
          </div>

          {/* Post-Setup Section */}
          <div className="mb-10">
            <label htmlFor="post-setup-input" className="block text-sm font-semibold text-[#344139] mb-4">
              <span className="mr-2">✓</span>Post-Setup Photo
            </label>
            <p className="text-sm text-gray-600 mb-4">Take a photo after completing the setup</p>

            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handlePhotoChange(e, setPostSetupPhoto)}
                className="hidden"
                id="post-setup-input"
              />
              <label
                htmlFor="post-setup-input"
                className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
                  postSetupPhoto
                    ? "border-green-300 bg-green-50"
                    : "border-[#cddbd0] hover:border-[#247553] hover:bg-[#f4f8f4]"
                }`}
              >
                <span className="text-3xl mb-2 block">{postSetupPhoto ? "✓" : "＋"}</span>
                <p className="font-semibold text-gray-900">
                  {postSetupPhoto ? postSetupPhoto.name : "Click to upload photo"}
                </p>
              </label>
            </div>

            {postSetupPhoto && postSetupPreview && (
              <div className="mt-4">
                <Image
                  src={postSetupPreview}
                  alt="Post-setup preview"
                  width={1200}
                  height={400}
                  unoptimized
                  className="h-40 w-full rounded-xl object-cover shadow-md"
                />
              </div>
            )}
          </div>

          {/* Notes Section */}
          <div className="mb-10">
            <label htmlFor="notes" className="block text-sm font-semibold text-[#344139] mb-4">
              <span className="mr-2">03</span>Optional Notes
            </label>
            <p className="text-sm text-gray-600 mb-4">Add any remarks or observations about the setup</p>

            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={5000}
              placeholder="Type your notes here... (optional)"
              className="w-full border border-[#d8dfd9] rounded-lg px-4 py-4 focus:ring-2 focus:ring-[#247553] focus:border-transparent transition resize-none bg-gray-50"
              rows={4}
            />
            <p className="mt-2 text-xs text-gray-500" aria-live="polite">{notes.length} / 5,000 characters</p>
          </div>

          {error && <p role="alert" className="mb-5 rounded-lg border border-[#efd8d4] bg-[#fcf4f2] px-3 py-2.5 text-xs text-[#9b4c40]">{error}</p>}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!preSetupPhoto || !postSetupPhoto || loading}
            className={`w-full py-4 rounded-xl font-bold text-lg transition shadow-lg flex items-center justify-center gap-2 ${
              !preSetupPhoto || !postSetupPhoto || loading
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#247553] text-white hover:shadow-xl"
            }`}
          >
            {loading ? (
              <>
                <span aria-hidden="true" className="animate-pulse">•••</span>
                Uploading...
              </>
            ) : (
              <>
                <span>✓</span>
                Confirm Setup & Continue
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
