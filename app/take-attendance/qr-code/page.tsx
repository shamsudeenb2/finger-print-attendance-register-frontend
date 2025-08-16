"use client";

import { useState } from "react";
import { useZxing } from "react-zxing";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import LiveClock from "@/components/ui/LiveClock";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

export default function QrAttendancePage() {
  const [status, setStatus] = useState<"scanning" | "success" | "error">(
    "scanning"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  // Use onResult instead of onDecode or onDecodeResult
  const { ref } = useZxing({
    onResult(result, error) {
      if (result && status === "scanning") {
        const userId = result.getText();
        verifyAttendance(userId);
      }
      if (error) {
        console.warn(error);
      }
    },
  });

  const verifyAttendance = async (userId: string) => {
    try {
      const res = await fetch("/api/take-attendance/qr-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      if (!res.ok) throw new Error("Failed to mark attendance");

      setStatus("success");
      setTimeout(() => {
        router.push("/take-attendance");
      }, 3000);
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to verify QR code");
    }
  };

  return (
    <div>
              <Navbar/>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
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
        ) : status === "scanning" ? (
          <>
            <h2 className="text-xl font-bold mb-4">Scan Your QR Code</h2>
            <video ref={ref} className="w-full h-72 rounded-lg" />
            <p className="mt-4 text-gray-600">
              Position your QR code inside the frame.
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <p className="text-red-500 font-medium">{errorMessage}</p>
          </div>
        )}
      </motion.div>
    </div>
    </div>
  );
}
