import { prisma } from "@/lib/prisma";
import { getDemoCompanyId } from "@/lib/demo-company";
import { centsToDollars } from "@/lib/money";

function startOfMonth() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export default async function DashboardPage() {
  const companyId = await getDemoCompanyId();
  const monthStart = startOfMonth();

  const [loads, expenses, fuel, def] = await Promise.all([
    prisma.load.findMany({ where: { companyId, pickupDate: { gte: monthStart } } }),
    prisma.expense.findMany({ where: { companyId, date: { gte: monthStart } } }),
    prisma.fuelEntry.findMany({ where: { companyId, date: { gte: monthStart } }, orderBy: { odometerMiles: "asc" } }),
    prisma.defEntry.findMany({ where: { companyId, date: { gte: monthStart } }, orderBy: { odometerMiles: "asc" } })
  ]);

  const revenue = loads.reduce((sum, load) => sum + load.rateCents, 0);
  const expenseTotal = expenses.reduce((sum, expense) => sum + expense.amountCents, 0);
  const fuelTotal = fuel.reduce((sum, entry) => sum + entry.totalCostCents, 0);
  const defTotal = def.reduce((sum, entry) => sum + entry.totalCostCents, 0);
  const loadedMiles = loads.reduce((sum, load) => sum + load.loadedMiles, 0);
  const emptyMiles = loads.reduce((sum, load) => sum + load.emptyMiles, 0);
  const totalMiles = loadedMiles + emptyMiles;
  const totalSpent = expenseTotal + fuelTotal + defTotal;
  const netProfit = revenue - totalSpent;
  const costPerMile = totalMiles > 0 ? totalSpent / totalMiles : 0;
  const profitPerMile = totalMiles > 0 ? netProfit / totalMiles : 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p>This month&apos;s trucking numbers in one place.</p>
        </div>
      </div>

      <div className="grid grid-4">
        <div className="card"><h3>Revenue</h3><div className="metric">{centsToDollars(revenue)}</div></div>
        <div className="card"><h3>Total Expenses</h3><div className="metric">{centsToDollars(totalSpent)}</div></div>
        <div className="card"><h3>Net Profit</h3><div className="metric">{centsToDollars(netProfit)}</div></div>
        <div className="card"><h3>Total Miles</h3><div className="metric">{totalMiles.toLocaleString()}</div></div>
      </div>

      <div style={{ height: 16 }} />

      <div className="grid grid-4">
        <div className="card"><h3>Loaded Miles</h3><div className="metric">{loadedMiles.toLocaleString()}</div></div>
        <div className="card"><h3>Empty Miles</h3><div className="metric">{emptyMiles.toLocaleString()}</div></div>
        <div className="card"><h3>Cost Per Mile</h3><div className="metric">{centsToDollars(Math.round(costPerMile))}</div></div>
        <div className="card"><h3>Profit Per Mile</h3><div className="metric">{centsToDollars(Math.round(profitPerMile))}</div></div>
      </div>

      <div style={{ height: 16 }} />

      <div className="grid grid-2">
        <div className="card"><h3>Fuel Spend</h3><div className="metric">{centsToDollars(fuelTotal)}</div></div>
        <div className="card"><h3>DEF Spend</h3><div className="metric">{centsToDollars(defTotal)}</div></div>
      </div>
    </>
  );
}
