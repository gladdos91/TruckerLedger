import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { dollarsToCents } from "@/lib/money";

export async function POST(request: Request) {
  const form = await request.formData();
  const companyId = await getDemoCompanyId();

  await prisma.load.create({
    data: {
      companyId,
      loadNumber: String(form.get("loadNumber") ?? ""),
      brokerName: String(form.get("brokerName") ?? "") || null,
      pickupLocation: String(form.get("pickupLocation") ?? ""),
      deliveryLocation: String(form.get("deliveryLocation") ?? ""),
      pickupDate: new Date(String(form.get("pickupDate"))),
      deliveryDate: form.get("deliveryDate") ? new Date(String(form.get("deliveryDate"))) : null,
      rateCents: dollarsToCents(String(form.get("rate") ?? "0")),
      loadedMiles: Number(form.get("loadedMiles") ?? 0),
      emptyMiles: Number(form.get("emptyMiles") ?? 0),
      status: String(form.get("status") ?? "BOOKED") as any,
      notes: String(form.get("notes") ?? "") || null
    }
  });

  return NextResponse.redirect(new URL("/loads", request.url));
}
