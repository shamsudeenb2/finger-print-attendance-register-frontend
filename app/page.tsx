"use client";

import { motion } from "framer-motion";
import { Fingerprint, QrCode } from "lucide-react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Navbar from "@/components/layout/Navbar";

export default function TakeAttendancePage() {
  const router = useRouter();

  const options = [
    {
      title: "Fingerprint Attendance",
      description:
        "Use the fingerprint scanner to mark your attendance quickly and securely.",
      icon: Fingerprint,
      onClick: () => router.push("/take-attendance/fingerprint"),
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "QR Code Attendance",
      description:
        "Scan the QR code provided at your department or office to mark attendance.",
      icon: QrCode,
      onClick: () => router.push("/take-attendance/qr-code"),
      color: "from-green-500 to-emerald-600",
    },
  ];

  return (
    <div>
      <Navbar/>
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center p-6">

      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-extrabold text-gray-800 mt-10"
      >
        Take Your Attendance
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-600 mt-3 text-center max-w-2xl"
      >
        Choose your preferred method below to quickly mark your attendance.
      </motion.p>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-4xl w-full">
        {options.map((option, index) => (
          <motion.div
            key={option.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className={`cursor-pointer p-6 rounded-2xl shadow-xl bg-white hover:shadow-2xl transition-shadow duration-300`}
            onClick={option.onClick}
          >
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center bg-gradient-to-r ${option.color} mb-6`}
            >
              <option.icon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{option.title}</h2>
            <p className="text-gray-600 mt-2">{option.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-16 text-gray-500 text-center max-w-lg"
      >
        <p className="mb-2">
          Tip: Make sure your fingerprint is registered or your department has a
          QR code ready.
        </p>
        <p className="text-sm">
          This page is open to everyone. Your attendance will be linked to your
          Employee ID.
        </p>
      </motion.div>
    </div>
    </div>
   
  );
}
