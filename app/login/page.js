"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState("form"); // form | otp
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendOtp(e) {
    e.preventDefault();
    if (!phone.trim()) return alert("Enter phone number");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Login failed");
      } else {
        setDevOtp(data.devOtp); // dev-only OTP
        setStep("otp");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e) {
    e.preventDefault();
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
        alert(data.error || "OTP verify failed");
      } else {
        // store user session (simple localStorage for now)
        localStorage.setItem("pashumitra_user", JSON.stringify(data.user));
        router.push("/dashboard"); // redirect after login
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-50 to-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        {step === "form" && (
          <form onSubmit={sendOtp} className="space-y-4">
            <h2 className="text-xl font-semibold text-center">Login</h2>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Enter phone number"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 text-white py-2 rounded-md"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={verifyOtp} className="space-y-4">
            <h2 className="text-xl font-semibold text-center">Verify OTP</h2>
            {devOtp && (
              <p className="text-xs text-red-600 text-center">
                (Dev OTP: {devOtp})
              </p>
            )}
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border px-3 py-2 rounded-md text-center tracking-widest"
              placeholder="Enter OTP"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 text-white py-2 rounded-md"
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
