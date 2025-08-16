import { startOfDay, endOfDay } from "date-fns";
import prisma from "@/lib/prisma";

export async function hasAlreadyTakenAttendance(userId: string) {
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

  return !!existing; // true if already taken
}
