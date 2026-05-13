import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";

export async function POST(request: Request) {
  const form = await request.formData();
  const companyId = await getDemoCompanyId();
  const gallons = Number(form.get("gallons") ?? 0);
  const pricePerGallon = Number(form.get("pricePerGallon") ?? 0);

  await prisma.fuelEntry.create({
    data: {
      companyId,
      date: new Date(String(form.get("date"))),
      vendor: String(form.get("vendor") ?? ""),
      location: String(form.get("location") ?? "") || null,
      gallons,
      pricePerGallonCents: Math.round(pricePerGallon * 100),
      totalCostCents: Math.round(gallons * pricePerGallon * 100),
      odometerMiles: Number(form.get("odometerMiles") ?? 0),
      notes: String(form.get("notes") ?? "") || null
    }
  });

  return NextResponse.redirect(new URL("/fuel", request.url));
}
