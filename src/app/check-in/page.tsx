"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import Image from "next/image";
import { checkIn } from "@/store/eventSlice";
import { RootState } from "@/store/store";

export default function CheckInPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { hydrated, checkedIn } = useSelector((state: RootState) => state.event);

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestLocation = useCallback(() => {
    setLocationError("");
    if (!navigator.geolocation) {
      setLocationError("Location isn’t available in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (error) => setLocationError(error.code === error.PERMISSION_DENIED
        ? "Allow location access in your browser settings, then try again."
        : "We couldn’t find your location. Check your signal and try again."),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }, []);

  useEffect(() => {
    if (hydrated && !checkedIn && sessionStorage.getItem("isAuth") === "true") requestLocation();
  }, [hydrated, checkedIn, requestLocation]);
  useEffect(() => {
    if (!hydrated) return;
    if (sessionStorage.getItem("isAuth") !== "true") router.replace("/signin");
    else if (checkedIn && !loading) router.replace("/dashboard");
  }, [hydrated, checkedIn, loading, router]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhoto(null);
      setPhotoPreview(null);
      e.target.value = "";
      setError("Choose an image file for the arrival photo.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setPhoto(null);
      setPhotoPreview(null);
      e.target.value = "";
      setError("The arrival photo must be smaller than 10 MB.");
      return;
    }
    setPhoto(file);
    const reader = new FileReader();
    reader.onloadend = () => setPhotoPreview(reader.result as string);
    reader.onerror = () => {
      setPhoto(null);
      setPhotoPreview(null);
      setError("We couldn’t preview that photo. Choose another image.");
    };
    reader.readAsDataURL(file);
  };

  const handleConfirmCheckIn = async () => {
    if (!photo || !location || loading) return;

    setError("");
    setLoading(true);
    const formData = new FormData();
    formData.append("photo", photo);
    formData.append("lat", location.lat.toString());
    formData.append("lng", location.lng.toString());

    try {
      const res = await fetch("/api/check-in", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const result = await res.json().catch(() => null);
        setError(result?.message || "Check-in failed. Try again.");
        setLoading(false);
        return;
      }

      dispatch(checkIn());
      router.push("/otp");
    } catch (error) {
      console.error("Check-in error:", error);
      setError("We couldn’t connect. Check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-[-.04em] text-[#18221d] mb-2">Vendor Check-In</h1>
          <p className="text-[#718077] text-base">Upload your arrival photo and confirm your location</p>
        </div>

        {/* Main Card */}
        <div className="surface p-6 sm:p-8">
          {/* Photo Section */}
          <div className="mb-8">
            <label htmlFor="photo-input" className="block text-sm font-semibold text-[#344139] mb-4">
              <span className="mr-2">01</span>Arrival Photo
            </label>

            <div className="relative mb-4">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
                id="photo-input"
              />
              <label
                htmlFor="photo-input"
                className="block w-full border-2 border-dashed border-[#cddbd0] rounded-xl p-8 text-center cursor-pointer hover:border-[#247553] hover:bg-[#f4f8f4] transition"
              >
                <span className="text-4xl mb-2 block">＋</span>
                <p className="font-semibold text-gray-900">Choose an arrival photo</p>
                <p className="text-sm text-gray-600 mt-1">PNG, JPG up to 10MB</p>
              </label>
            </div>

            {photoPreview && (
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Photo Preview</p>
                <Image src={photoPreview} alt="Preview" width={1200} height={480} unoptimized className="h-48 w-full rounded-xl object-cover shadow-md" />
              </div>
            )}
          </div>

          {/* Location Section */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-[#344139] mb-4">
              <span className="mr-2">02</span>Location
            </label>

            {location ? (
              <div className="bg-[#f1f7f2] border border-[#cee0d2] rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">Location Captured</p>
                    <p className="text-sm text-gray-900 font-mono mt-1">
                      Latitude: {location.lat.toFixed(6)}
                    </p>
                    <p className="text-sm text-gray-900 font-mono mt-1">
                      Longitude: {location.lng.toFixed(6)}
                    </p>
                  </div>
                  <span className="text-4xl">✓</span>
                </div>
              </div>
            ) : (
              <div className={`rounded-xl border p-5 text-center ${locationError ? "border-[#e8dfc1] bg-[#faf7ed]" : "border-[#e2e8e2] bg-[#f8faf8]"}`}>
                <p className={`font-semibold ${locationError ? "text-[#71613a]" : "text-[#68736c]"}`}>{locationError || "Finding your location…"}</p>
                {locationError && <button type="button" onClick={requestLocation} className="mt-3 rounded-lg border border-[#d8dfd9] bg-white px-3 py-2 text-xs font-semibold text-[#344139] hover:bg-[#f5f7f4]">Try again</button>}
              </div>
            )}
          </div>

          {/* Confirm Button */}
          {error && <p role="alert" className="mb-4 rounded-lg border border-[#efd8d4] bg-[#fcf4f2] px-3 py-2.5 text-xs text-[#9b4c40]">{error}</p>}
          <button
            onClick={handleConfirmCheckIn}
            disabled={!photo || !location || loading}
            className="w-full bg-[#247553] text-white py-4 rounded-lg font-semibold text-sm hover:bg-[#1d6044] disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span aria-hidden="true" className="animate-pulse">•••</span>
                Confirming Check-In...
              </>
            ) : (
              <>
                <span>✓</span>
                Confirm Check-In & Continue
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
