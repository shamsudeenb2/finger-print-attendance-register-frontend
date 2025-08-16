import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(req: NextRequest) {
//   const { employeeId } = await req.json()
const searchParams = req.nextUrl.searchParams;
  const employeeId = searchParams.get('employeeId');

  if (!employeeId) {
    return NextResponse.json({ error: 'Missing data' }, { status: 400 })
  }

  try {
    const user= await prisma.user.findUnique({
      where: { employeeId }
    })

    return NextResponse.json(user)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Error saving fingerprint' }, { status: 500 })
  }
}
