import { NextRequest, NextResponse } from "next/server";
import { userSchema } from "@/lib/validations/userSchema";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = userSchema.parse(body);

    // Save the validated data to the database
    const user = await prisma.user.create({
      data: {
        name: data.fullName,
        phone: data.phoneNumber,
        employeeId: data.employeeId,
        role: data.role,
        department: data.department,
        password: data.password,
        email: data.email
        // fingerprintTemplate can be null at registration, handled later
      },
    });

    return NextResponse.json(
      { message: "User registered successfully", user },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error registering user:", error);
    return NextResponse.json(
      { message: error.message || "Failed to register user" },
      { status: 400 }
    );
  }
}

