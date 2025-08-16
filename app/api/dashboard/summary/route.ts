import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { startOfDay, endOfDay } from "date-fns";

export async function GET() {
  try {
    const todayStart = startOfDay(new Date());
    const todayEnd = endOfDay(new Date());

    console.log("name it")
    // Get all attendances for today
    const todayAttendances = await prisma.attendance.findMany({
      where: {
        timestamp: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
    });

    // Count total employees (for absent calculation)
    const totalEmployees = await prisma.user.count();

    // Number of unique employees that marked attendance today
    const presentUserIds = new Set(todayAttendances.map(a => a.userId));

    const presentCount = presentUserIds.size;

    // Count lateness, early, QR and Fingerprint users
    const latenessCount = todayAttendances.filter(a => a.status.toLowerCase() === "late").length;
    const earlyCount = todayAttendances.filter(a => a.status.toLowerCase() === "early").length;
    const qrCount = todayAttendances.filter(a => a.method.toLowerCase() === "qrcode").length;
    const fingerprintCount = todayAttendances.filter(a => a.method.toLowerCase() === "fingerprint").length;

    // Absent = total employees - present ones
    const absentCount = totalEmployees - presentCount;

    const data = [
      { title: "Number of Absent", value: absentCount },
      { title: "Average Present", value: presentCount },
      { title: "Average Lateness", value: latenessCount },
      { title: "Average Early", value: earlyCount },
      { title: "QR Code Users", value: qrCount },
      { title: "Fingerprint Users", value: fingerprintCount },
    ];

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard summary" },
      { status: 500 }
    );
  }
}
