// import { NextRequest, NextResponse } from 'next/server'
// import prisma from '@/lib/prisma'

// export async function POST(req: NextRequest) {
//   const { employeeId, template } = await req.json()

//   if (!employeeId || !template) {
//     return NextResponse.json({ error: 'Missing data' }, { status: 400 })
//   }

//   try {
//     await prisma.user.update({
//       where: { employeeId },
//       data: { fingerprintTemplate: template },
//     })

//     return NextResponse.json({ message: 'Fingerprint saved' })
//   } catch (err) {
//     console.error(err)
//     return NextResponse.json({ error: 'Error saving fingerprint' }, { status: 500 })
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const FINGERPRINT_AGENT_URL = "http://localhost:5012/api/Fingerprint/scan";


export async function POST(
  req: NextRequest,
  // { params }: { params: { userId: string } }
) {
  
  

  try {
    console.log("capturing fingerprint ...", data)
    // 1. Find the user
    // const user = await prisma.user.findUnique({
    //   where: { id: id },
    // });

    // if (!user) {
    //   return NextResponse.json(
    //     { message: "User not found" },
    //     { status: 404 }
    //   );
    // }

    // // 2. If already has a fingerprint template
    // if (user.fingerprintTemplate) {
    //   return NextResponse.json(
    //     { message: "Fingerprint already captured" },
    //     { status: 200 }
    //   );
    // }

    // 3. Request fingerprint capture from C# service agent
    const agentResponse = await fetch(FINGERPRINT_AGENT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    const agentData = await agentResponse.json();
    if (!agentResponse.ok) {
      return NextResponse.json(
        { message:  agentData.error},
        { status: 500 }
      );
    }

    // const agentData = await agentResponse.json();

    if (!agentData || !agentData.template) {
      return NextResponse.json(
        { message: "Fingerprint capture failed" },
        { status: 500 }
      );
    }

    // const templateBytes = Buffer.from(agentData.template, "base64");

    // 4. Save fingerprint template to database
    const userTemplate = await prisma.user.update({
      where: { id: userId },
      data: {
        fingerprintTemplate: agentData.template,
      },
    });

    console.log("template update", userTemplate)

    if(userTemplate){
      return NextResponse.json(
        { message:  agentData.error},
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: "Fingerprint captured successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error during fingerprint capture:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
