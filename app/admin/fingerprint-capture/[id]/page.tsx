"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';
import { CheckCircle2,  } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";

import {  Fingerprint} from "lucide-react";

export default function FingerprintCapturePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [isCapturing, setIsCapturing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCapture = async () => {
    try {
      setIsCapturing(true);

      // Call your service agent
      const res = await fetch(`http://localhost:3000/api/users/fingerprint`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        toast.error(data.message)
        throw new Error("Failed to capture fingerprint");
      }
        

      // Simulate capture delay
      setTimeout(() => {
        setIsCapturing(false);
        setIsSuccess(true);

        toast.success(
          
          `Fingerprint for user ${id} ${data.message}.`,
        );
      }, 2000);
    } catch (error) {
      setIsCapturing(false);
      toast.error(
         "Could not capture fingerprint. Please try again.",
      );
    }
  };

  // Redirect back after 3 seconds on success
  useEffect(() => {
    if (isSuccess) {
      const timeout = setTimeout(() => {
        router.push("/admin/register-user");
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [isSuccess, router]);

  return (
    <DashboardLayout>
    <div className="flex items-center justify-center h-[100vh] bg-gray-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center justify-center w-80 h-96"
      >
        {!isSuccess ? (
          <>
            <div className="flex-1 flex flex-col items-center justify-center w-full">
              {isCapturing ? (
               <>
                 <div className="w-32 h-32 border-8 border-blue-100 border-t-blue-500 rounded-full animate-spin" />
                <h2>Place your Finger again</h2>
               </>
              ) : (
                <Fingerprint className="w-20 h-20 text-blue-600" />
              )}
            </div>

            <Button
              onClick={handleCapture}
              disabled={isCapturing}
              className="w-full mt-6"
            >
              {isCapturing ? "Capturing..." : "Capture Fingerprint"}
            </Button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center flex-1">
            <CheckCircle2 className="w-24 h-24 text-green-500 mb-4" />
            <p className="text-lg font-semibold text-green-600 text-center">
              Fingerprint Captured Successfully!
            </p>
            <p className="text-gray-500 mt-2 text-sm">
              Redirecting back to registration...
            </p>
          </div>
        )}
      </motion.div>
    </div>
    </DashboardLayout>
  );
}
