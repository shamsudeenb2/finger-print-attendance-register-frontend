"use client";

import { useParams, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Printer, Download, QrCode } from "lucide-react";
import LiveClock from "@/components/ui/LiveClock";
import { QRCodeCanvas } from "qrcode.react";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function QrGeneratorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const qrRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "printed" | "downloading">(
    "idle"
  );

  const handlePrint = () => {
    if (!qrRef.current) return;
    const printWindow = window.open("", "PRINT", "width=600,height=600");
    if (printWindow) {
      printWindow.document.write("<html><head><title>QR Code</title></head><body>");
      printWindow.document.write(qrRef.current.innerHTML);
      printWindow.document.write("</body></html>");
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
      setStatus("printed");
      setTimeout(() => {
        setStatus("idle");
        router.push("/take-attendance");
      }, 3000);
    }
  };

  const handleDownload = () => {
    const canvas = document.querySelector<HTMLCanvasElement>("canvas");
    if (!canvas) return;
    setStatus("downloading");
    const link = document.createElement("a");
    link.download = `qr-${id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setTimeout(() => setStatus("idle"), 1500);
  };
  console.log("user id", id)
  return (
    <DashboardLayout>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      {/* Live Clock */}
      <div className="absolute top-6">
        <LiveClock />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-2xl rounded-xl p-8 text-center"
      >
        {status === "printed" ? (
          <div className="flex flex-col items-center justify-center">
            <CheckCircle className="w-24 h-24 text-green-500" />
            <h2 className="text-2xl font-bold mt-4">QR Code Printed</h2>
            <p className="text-gray-600 mt-2">
              Redirecting back in a few seconds...
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-4">User QR Code</h2>
            <div
              ref={qrRef}
              className="flex flex-col items-center justify-center"
            >
              <div className="w-40 h-40 flex items-center justify-center mb-4">
                <QRCodeCanvas value={id} size={160} />
              </div>
              <p className="text-gray-600">Employee ID: {id}</p>
            </div>

            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center gap-2"
              >
                <Printer className="w-5 h-5" /> Print
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold flex items-center gap-2"
              >
                <Download className="w-5 h-5" /> Download
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
    </DashboardLayout>
  );
}
