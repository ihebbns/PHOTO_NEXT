import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_request, { params }) {
  const { phoneNumber } = params;
  const client = await prisma.client.findUnique({
    where: { num: phoneNumber },
  });

  if (!client) {
    return NextResponse.json({ message: "Client not found." }, { status: 404 });
  }

  return NextResponse.json(client);
}
