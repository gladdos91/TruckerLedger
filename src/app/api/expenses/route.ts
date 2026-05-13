import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { dollarsToCents } from "@/lib/money";

export async function POST(request: Request) {
  const form = await request.formData();
  const companyId = await getDemoCompanyId();

  await prisma.expense.create({
    data: {
      companyId,
      date: new Date(String(form.get("date"))),
      vendor: String(form.get("vendor") ?? ""),
      category: String(form.get("category") ?? "MISCELLANEOUS") as any,
      amountCents: dollarsToCents(String(form.get("amount") ?? "0")),
      paymentMethod: String(form.get("paymentMethod") ?? "") || null,
      taxDeductible: String(form.get("taxDeductible") ?? "true") === "true",
      notes: String(form.get("notes") ?? "") || null
    }
  });

  return NextResponse.redirect(new URL("/expenses", request.url));
}
