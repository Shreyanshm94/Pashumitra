// app/register/page.js
"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [step, setStep] = useState("form"); // form | otp | done
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [mockOtp, setMockOtp] = useState(() => {
    try {
      return sessionStorage.getItem("mock_otp") || "";
    } catch {
      return "";
    }
  });
  const [loading, setLoading] = useState(false);

  async function sendOtp(e) {
    e?.preventDefault();
    if (!name.trim() || !phone.trim()) {
      return alert("Please enter name and phone.");
    }
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Register API error:", data);
        alert(data.error || "Register failed");
        setLoading(false);
        return;
      }

      // dev-only OTP returned by server
      const devOtp = data.devOtp ?? "";
      setMockOtp(devOtp);
      try { sessionStorage.setItem("mock_otp", devOtp); } catch {}
      setStep("otp");
    } catch (err) {
      console.error("Network error sending OTP:", err);
      alert("Network error. Check server logs.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e) {
    e?.preventDefault();
    if (!otp.trim()) return alert("Enter OTP");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim(), otp: otp.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Verify API error:", data);
        alert(data.error || "OTP verify failed");
        setLoading(false);
        return;
      }

      // success: server returns user object
      try { localStorage.setItem("pashumitra_user", JSON.stringify(data.user)); } catch {}
      try { sessionStorage.removeItem("mock_otp"); } catch {}
      setStep("done");
    } catch (err) {
      console.error("Network error verifying OTP:", err);
      alert("Network error. Check server logs.");
    } finally {
      setLoading(false);
    }
  }

  async function resendOtp() {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Resend failed");
        setLoading(false);
        return;
      }

      const devOtp = data.devOtp ?? "";
      setMockOtp(devOtp);
      try { sessionStorage.setItem("mock_otp", devOtp); } catch {}
      alert("OTP resent (dev). Check UI or console.");
    } catch (err) {
      console.error("Resend network error:", err);
      alert("Network error. Check server logs.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-start">
      <div className="w-full max-w-md mx-auto px-5 py-8">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
              P
            </div>
            <div>
              <h1 className="text-lg font-semibold text-green-800">Pashumitra</h1>
              <p className="text-xs text-gray-500">Smart livestock for farmers</p>
            </div>
          </div>

          {step === "form" && (
            <>
              <h2 className="text-center text-xl font-semibold mb-2">Register</h2>
              <p className="text-xs text-gray-500 text-center mb-4">
                Enter your name and phone to receive a one-time code.
              </p>

              <form onSubmit={sendOtp} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="e.g. Ram Kumar"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone number</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="+91 98XXXXXXXX"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-700 text-white py-2 rounded-md font-medium text-sm shadow-sm hover:bg-green-800 disabled:opacity-60"
                >
                  {loading ? "Sending…" : "Send OTP"}
                </button>
              </form>
              <p className="text-xs text-gray-400 mt-4 text-center">
                By continuing, you agree to receive SMS. (This demo uses a mock OTP — dev-only)
              </p>
            </>
          )}

          {step === "otp" && (
            <>
              <h2 className="text-center text-xl font-semibold mb-1">Verify OTP</h2>
              <p className="text-sm text-gray-600 text-center mb-3">
                Enter the 6-digit code sent to <strong>{phone}</strong>
              </p>

              {/* DEV: show mock OTP on screen to speed up testing */}
              {mockOtp && (
                <p className="text-center text-xs text-red-600 mb-3">
                  (Dev-only) Mock OTP: <strong className="tracking-widest">{mockOtp}</strong>
                </p>
              )}

              <form onSubmit={verifyOtp} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Enter OTP</label>
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/[^\d]/g, ""))}
                    className="mt-1 w-full border rounded-md px-3 py-2 text-sm tracking-widest text-center text-lg focus:outline-none focus:ring-2 focus:ring-green-200"
                    placeholder="000000"
                    inputMode="numeric"
                    maxLength={6}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-700 text-white py-2 rounded-md font-medium text-sm shadow-sm hover:bg-green-800 disabled:opacity-60"
                >
                  {loading ? "Verifying…" : "Verify & Login"}
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setStep("form");
                      setOtp("");
                    }}
                    className="flex-1 border border-gray-200 rounded-md py-2 text-sm"
                    type="button"
                  >
                    Edit Number
                  </button>

                  <button
                    onClick={() => resendOtp()}
                    className="flex-1 border border-green-600 text-green-700 rounded-md py-2 text-sm disabled:opacity-60"
                    type="button"
                    disabled={loading}
                  >
                    Resend OTP
                  </button>
                </div>
              </form>

              <p className="text-xs text-gray-400 mt-3 text-center">
                (Demo: OTP shown above for development — remove before production)
              </p>
            </>
          )}

          {step === "done" && (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-green-800 mb-2">Welcome, {name}!</h2>
              <p className="text-sm text-gray-600 mb-4">You are now registered and logged in.</p>

              <Link href="/" className="inline-block w-full bg-green-700 text-white py-2 rounded-md text-sm text-center">
                Go to Home
              </Link>
            </div>
          )}
        </div>

        <div className="text-center text-xs text-gray-400 mt-4">
          Need help? Visit nearest extension center or call support.
        </div>
      </div>
    </main>
  );
}
