import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const clients = await prisma.client.findMany({
    orderBy: { reservationNumber: "asc" },
  });

  return NextResponse.json(clients);
}

export async function POST(request) {
  const body = await request.json();
  const name = body?.name?.trim();
  const num = body?.num?.trim();

  const setting = await prisma.appSetting.findUnique({ where: { id: 1 } });
  const isOpen = setting?.reservationOpen ?? true;

  if (!isOpen) {
    return NextResponse.json({ message: "Reservations are closed." }, { status: 403 });
  }

  if (!name || !num) {
    return NextResponse.json({ message: "Name and phone are required." }, { status: 400 });
  }

  if (!/^\d{8}$/.test(num)) {
    return NextResponse.json({ message: "Phone number must be exactly 8 digits." }, { status: 400 });
  }

  try {
    const client = await prisma.client.create({
      data: { name, num },
    });

    return NextResponse.json(client, { status: 201 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json({ message: "Phone number already exists." }, { status: 409 });
    }

    throw error;
  }
}
