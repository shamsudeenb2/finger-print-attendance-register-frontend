"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle, Fingerprint } from "lucide-react";
import LiveClock from "@/components/ui/LiveClock";
import Navbar from "@/components/layout/Navbar";

export default function FingerprintAttendancePage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "scanning" | "success" | "error">("idle");
  const [scannerConnected, setScannerConnected] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Auto-check if the fingerprint scanner service agent is running
  useEffect(() => {
    async function checkScanner() {
      try {
        const res = await fetch("http://localhost:3000/api/take-attendance/fingerprint/scanner-status", {
          cache: "no-store",
        });

        const data = await res.json();
        console.log("status data front end", data)
        if (!res.ok) throw new Error("Scanner not reachable");
        
        setScannerConnected(data.connected);
      } catch {
        setScannerConnected(false);
      }
    }

    checkScanner();
  }, []);

  const handleVerify = async () => {
    if (!scannerConnected) {
      setErrorMessage("Fingerprint scanner not connected!");
      return;
    }

    setStatus("scanning");
    setErrorMessage("");

    try {
      // Call service agent to capture fingerprint and verify
      const res = await fetch("http://localhost:3000/api/take-attendance/fingerprint/verify", {
        method: "POST",
      });

      if (!res.ok) throw new Error("Failed to verify fingerprint");
         const data = await res.json();

      if (data.success) {
        setStatus("success");
        setTimeout(() => {
          // router.push("/take-attendance");
          setStatus("idle");
        }, 3000);
      } else {
        setStatus("error");
        setErrorMessage(data.message);
      }
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to connect to scanner.");
    }
  };

  return (
    <div>
          <Navbar/>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      {/* Live clock */}
      <div className="absolute top-6">
        <LiveClock />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-2xl rounded-xl p-8 text-center"
      >
        {status === "success" ? (
          <div className="flex flex-col items-center justify-center">
            <CheckCircle className="w-24 h-24 text-green-500" />
            <h2 className="text-2xl font-bold mt-4">Attendance Marked</h2>
            <p className="text-gray-600 mt-2">
              Redirecting back in a few seconds...
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg mb-6">
                {status === "scanning" ? (
                  <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Fingerprint className="w-20 h-20 text-blue-600" />
                )}
              </div>

              <button
                disabled={status === "scanning"}
                onClick={handleVerify}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition disabled:opacity-50"
              >
                {status === "scanning" ? "Taking Attendance..." : "Place your Finger to Take Attendance"}
              </button>
            </div>

            {!scannerConnected && (
              <p className="text-red-500 mt-4 font-medium">
                Fingerprint scanner not connected!
              </p>
            )}

            {errorMessage && (
              <p className="text-red-500 mt-4 font-medium">{errorMessage}</p>
            )}
          </>
        )}
      </motion.div>
    </div>
    </div>
  );
}
