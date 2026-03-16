import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [setting, firstClient] = await Promise.all([
    prisma.appSetting.findUnique({ where: { id: 1 } }),
    prisma.client.findFirst({ orderBy: { reservationNumber: "asc" } }),
  ]);

  return NextResponse.json({
    isOpen: setting?.reservationOpen ?? true,
    currentNumber: firstClient?.reservationNumber ?? null,
  });
}
