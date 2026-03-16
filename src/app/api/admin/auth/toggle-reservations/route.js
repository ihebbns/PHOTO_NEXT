import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const isOpen = Boolean(body?.isOpen);
  const updated = await prisma.appSetting.upsert({
    where: { id: 1 },
    update: { reservationOpen: isOpen },
    create: { id: 1, reservationOpen: isOpen },
  });

  return NextResponse.json({ isOpen: updated.reservationOpen });
}
