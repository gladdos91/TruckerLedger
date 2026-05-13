import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { dollarsToCents } from "@/lib/money";

export async function POST(request: Request) {
  const form = await request.formData();
  const companyId = await getDemoCompanyId();
  const date = new Date(String(form.get("date")));
  const amount = String(form.get("amount") ?? "");
  const category = String(form.get("category") ?? "");

  await prisma.receipt.create({
    data: {
      companyId,
      date,
      vendor: String(form.get("vendor") ?? "") || null,
      amountCents: amount ? dollarsToCents(amount) : null,
      category: category ? category as any : null,
      fileName: String(form.get("fileName") ?? ""),
      fileKey: String(form.get("fileKey") ?? ""),
      fileUrl: String(form.get("fileUrl") ?? "") || null,
      month: date.getMonth() + 1,
      year: date.getFullYear(),
      notes: String(form.get("notes") ?? "") || null
    }
  });

  return NextResponse.redirect(new URL("/receipts", request.url));
}
