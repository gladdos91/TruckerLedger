import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { centsToDollars } from "@/lib/money";

export default async function ReportsPage() {
  const companyId = await getDemoCompanyId();
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [loads, expenses, fuel, def] = await Promise.all([
    prisma.load.findMany({ where: { companyId, pickupDate: { gte: monthStart } } }),
    prisma.expense.findMany({ where: { companyId, date: { gte: monthStart } } }),
    prisma.fuelEntry.findMany({ where: { companyId, date: { gte: monthStart } } }),
    prisma.defEntry.findMany({ where: { companyId, date: { gte: monthStart } } })
  ]);

  const revenue = loads.reduce((sum, load) => sum + load.rateCents, 0);
  const expenseTotal = expenses.reduce((sum, expense) => sum + expense.amountCents, 0);
  const fuelTotal = fuel.reduce((sum, entry) => sum + entry.totalCostCents, 0);
  const defTotal = def.reduce((sum, entry) => sum + entry.totalCostCents, 0);
  const loadedMiles = loads.reduce((sum, load) => sum + load.loadedMiles, 0);
  const emptyMiles = loads.reduce((sum, load) => sum + load.emptyMiles, 0);
  const totalMiles = loadedMiles + emptyMiles;
  const totalExpenses = expenseTotal + fuelTotal + defTotal;

  return (
    <>
      <div className="page-header"><div><h2>Reports</h2><p>Monthly financial summary. PDF and CSV exports come next.</p></div></div>
      <div className="card">
        <table className="table"><tbody>
          <tr><th>Revenue</th><td>{centsToDollars(revenue)}</td></tr>
          <tr><th>General Expenses</th><td>{centsToDollars(expenseTotal)}</td></tr>
          <tr><th>Fuel</th><td>{centsToDollars(fuelTotal)}</td></tr>
          <tr><th>DEF</th><td>{centsToDollars(defTotal)}</td></tr>
          <tr><th>Total Expenses</th><td>{centsToDollars(totalExpenses)}</td></tr>
          <tr><th>Net Profit</th><td>{centsToDollars(revenue - totalExpenses)}</td></tr>
          <tr><th>Loaded Miles</th><td>{loadedMiles.toLocaleString()}</td></tr>
          <tr><th>Empty Miles</th><td>{emptyMiles.toLocaleString()}</td></tr>
          <tr><th>Total Miles</th><td>{totalMiles.toLocaleString()}</td></tr>
        </tbody></table>
      </div>
    </>
  );
}
