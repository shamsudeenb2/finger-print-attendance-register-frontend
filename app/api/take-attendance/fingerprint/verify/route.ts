// import { NextResponse } from "next/server";

// const SERVICE_AGENT_BASE_URL = "http://localhost:5012/api/Fingerprint/verify";

// export async function POST() {
//   try {
//     const res = await fetch(`${SERVICE_AGENT_BASE_URL}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//     });

//     if (!res.ok) {
//       return NextResponse.json(
//         { success: false, message: "Verification failed" },
//         { status: 500 }
//       );
//     }

//     const data = await res.json();
//     return NextResponse.json(data);
//   } catch (error) {
//     return NextResponse.json(
//       { success: false, message: "Cannot connect to fingerprint service" },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hasAlreadyTakenAttendance } from "@/hooks/checkAttendance";

const SERVICE_AGENT_VERIFY_URL = "http://localhost:5012/api/Fingerprint/verify";

export async function POST() {
  try {
    // 1. Fetch all users with fingerprint templates
    const users = await prisma.user.findMany({
      select: {
        id: true,
        fingerprintTemplate: true,
      },
      where: {
        fingerprintTemplate: {
          not: null,
        },
      },
    });

    // Prepare payload for C# agent
    const payload = {
      templates: users.map((u) => ({
        userId: u.id,
        template: u.fingerprintTemplate,
      })),
    };

    

    // 2. Send templates to C# verify endpoint
    const res = await fetch(SERVICE_AGENT_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload.templates),
    });

    if (!res.ok) {
      throw new Error("C# service verify failed");
    }

    const data = await res.json();
    
    
    // Expected response: { success: true, userId: 123 }
    if (data.success && data.userId) {
       const alreadyTaken = await hasAlreadyTakenAttendance(data.userId);

        if (alreadyTaken) {
          return NextResponse.json({
            success: false,
            message: "Attendance already taken today",
          });
        }

    // 3. Save attendance record
      const att= await prisma.attendance.create({
        data: {
          userId: data.userId,
          method: "fingerprint",
          type: "check-in", // or "check-out" depending on logic
          status: "present",
        },
      });

      console.log("verify finger data", att)
      return NextResponse.json({
        success: true,
        userId: data.userId,
      });
    }

    return NextResponse.json({ success: false, message:" Finger fail to verify" }, { status: 404 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message:" Finger fail to verify" }, { status: 500 });
  }
}
