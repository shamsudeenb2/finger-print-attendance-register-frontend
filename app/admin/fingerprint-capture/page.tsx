"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from 'sonner';
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function FingerprintLookupPage() {
  const [employeeId, setEmployeeId] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLookup = async () => {
    if (!employeeId) {
      toast.error("Please enter an Employee ID.");
      return;
    }

    try {
      setLoading(true);

      // Example: Call API route to fetch userId
      const res = await fetch(`/api/users/employee?employeeId=${employeeId}`);
      if (!res.ok) throw new Error("Employee not found");

      const data = await res.json();
      const userId = data.id; // backend returns { userId: "123" }

      toast.success(`Redirecting to fingerprint capture for ${employeeId}...`,
      );

      setTimeout(() => {
        router.push(`/admin/fingerprint-capture/${userId}`);
      }, 1000);
    } catch (error) {
      toast.error("Could not find a user with that Employee ID.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLookup();
    }
  };

  return (
    <DashboardLayout>
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md flex flex-col items-center"
      >
        <h1 className="text-2xl font-bold mb-6">Find Employee</h1>
        <p className="text-gray-500 mb-6 text-center">
          Enter an Employee ID to capture or update their fingerprint.
        </p>

        <Input
          placeholder="Enter Employee ID"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          onKeyDown={handleKeyPress}
          className="mb-4"
        />

        <Button
          onClick={handleLookup}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Searching..." : "Find and Capture"}
        </Button>
      </motion.div>
    </div>
  </DashboardLayout>
  );
}
