import { ExpenseCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { centsToDollars } from "@/lib/money";

export default async function ReceiptsPage() {
  const companyId = await getDemoCompanyId();
  const receipts = await prisma.receipt.findMany({ where: { companyId }, orderBy: { date: "desc" }, take: 100 });

  const grouped = receipts.reduce<Record<string, typeof receipts>>((acc, receipt) => {
    const key = `${receipt.year}-${String(receipt.month).padStart(2, "0")}`;
    acc[key] = acc[key] ?? [];
    acc[key].push(receipt);
    return acc;
  }, {});

  return (
    <>
      <div className="page-header"><div><h2>Receipts</h2><p>Monthly receipt organization. File upload storage is wired in the next step.</p></div></div>
      <div className="card">
        <form className="form" action="/api/receipts" method="post">
          <div className="form-row"><label>Date<input name="date" type="date" required /></label><label>Vendor<input name="vendor" /></label></div>
          <div className="form-row"><label>Category<select name="category"><option value="">None</option>{Object.values(ExpenseCategory).map((category) => <option key={category}>{category}</option>)}</select></label><label>Amount<input name="amount" type="number" step="0.01" /></label></div>
          <div className="form-row"><label>File Name<input name="fileName" placeholder="receipt.jpg" required /></label><label>File Key<input name="fileKey" placeholder="2026/05/fuel/receipt.jpg" required /></label></div>
          <label>File URL<input name="fileUrl" placeholder="R2 or S3 URL later" /></label>
          <label>Notes<textarea name="notes" /></label>
          <button className="button" type="submit">Save Receipt Record</button>
        </form>
      </div>
      <div style={{ height: 16 }} />
      <div className="grid">
        {Object.entries(grouped).map(([month, items]) => (
          <div className="card" key={month}>
            <h3>{month}</h3>
            <table className="table"><thead><tr><th>Date</th><th>Vendor</th><th>Category</th><th>Amount</th><th>File</th></tr></thead><tbody>
              {items.map((receipt) => <tr key={receipt.id}><td>{receipt.date.toLocaleDateString()}</td><td>{receipt.vendor ?? ""}</td><td>{receipt.category ?? ""}</td><td>{receipt.amountCents ? centsToDollars(receipt.amountCents) : ""}</td><td>{receipt.fileName}</td></tr>)}
            </tbody></table>
          </div>
        ))}
      </div>
    </>
  );
}
