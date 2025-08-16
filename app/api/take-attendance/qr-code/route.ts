import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { startOfDay, endOfDay } from "date-fns";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "userId is required" },
        { status: 400 }
      );
    }

    // Check if the user exists
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Ensure the user has not already taken attendance today
    const todayStart = startOfDay(new Date());
    const todayEnd = endOfDay(new Date());

    const existing = await prisma.attendance.findFirst({
      where: {
        userId,
        timestamp: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, message: "Attendance already taken today" },
        { status: 400 }
      );
    }

    // Save attendance
    const attendance = await prisma.attendance.create({
      data: {
        userId,
        method: "qrcode",
        type: "check-in",
        status: "present",
      },
    });

    return NextResponse.json(
      { success: true, attendance },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
