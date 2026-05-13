import { ExpenseCategory } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { centsToDollars } from "@/lib/money";

export default async function ExpensesPage() {
  const companyId = await getDemoCompanyId();
  const expenses = await prisma.expense.findMany({ where: { companyId }, orderBy: { date: "desc" }, take: 75 });

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Expenses</h2>
          <p>Track tax ready trucking expenses.</p>
        </div>
      </div>

      <div className="card">
        <form className="form" action="/api/expenses" method="post">
          <div className="form-row">
            <label>Date<input name="date" type="date" required /></label>
            <label>Vendor<input name="vendor" required /></label>
          </div>
          <div className="form-row">
            <label>Category<select name="category">{Object.values(ExpenseCategory).map((category) => <option key={category}>{category}</option>)}</select></label>
            <label>Amount<input name="amount" type="number" step="0.01" required /></label>
          </div>
          <div className="form-row">
            <label>Payment Method<input name="paymentMethod" /></label>
            <label>Tax Deductible<select name="taxDeductible"><option value="true">Yes</option><option value="false">No</option></select></label>
          </div>
          <label>Notes<textarea name="notes" /></label>
          <button className="button" type="submit">Add Expense</button>
        </form>
      </div>

      <div style={{ height: 16 }} />

      <div className="card">
        <table className="table">
          <thead><tr><th>Date</th><th>Vendor</th><th>Category</th><th>Amount</th><th>Tax</th></tr></thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.date.toLocaleDateString()}</td>
                <td>{expense.vendor}</td>
                <td>{expense.category}</td>
                <td>{centsToDollars(expense.amountCents)}</td>
                <td>{expense.taxDeductible ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
